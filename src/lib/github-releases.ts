export const GITHUB_OWNER = "ikykalok";
export const GITHUB_REPO = "Drop-App";
export const GITHUB_RELEASES_API = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;
export const GITHUB_RELEASES_PAGE = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases`;

export type ApkReleaseStatus =
  | "available"
  | "no_apk"
  | "coming_soon"
  | "unavailable";

export interface ApkAssetInfo {
  name: string;
  size: number;
  downloadUrl: string;
}

export interface ApkReleaseResponse {
  status: ApkReleaseStatus;
  version: string | null;
  tag: string | null;
  releaseName: string | null;
  publishedAt: string | null;
  releaseNotes: string | null;
  releaseUrl: string;
  apk: ApkAssetInfo | null;
  checkedAt: string;
  cached?: boolean;
  stale?: boolean;
  message?: string;
}

interface GitHubAssetRaw {
  name?: unknown;
  size?: unknown;
  browser_download_url?: unknown;
}

interface GitHubReleaseRaw {
  tag_name?: unknown;
  name?: unknown;
  published_at?: unknown;
  body?: unknown;
  html_url?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  assets?: unknown;
}

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const FORCE_REFRESH_COOLDOWN_MS = 30 * 1000; // 30 seconds

interface CacheState {
  latest: ApkReleaseResponse | null;
  latestAt: number;
  lastValidApk: ApkReleaseResponse | null;
}

const cache: CacheState = {
  latest: null,
  latestAt: 0,
  lastValidApk: null,
};

/**
 * Validates that a GitHub release page URL belongs to the expected Drop-App repository over HTTPS.
 */
export function isTrustedReleasePageUrl(rawUrl: unknown): rawUrl is string {
  if (typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    if (parsed.hostname !== "github.com") return false;
    const expectedPrefix = `/${GITHUB_OWNER}/${GITHUB_REPO}/`;
    return parsed.pathname.toLowerCase().startsWith(expectedPrefix.toLowerCase());
  } catch {
    return false;
  }
}

/**
 * Validates that an APK download URL is HTTPS and originates from the expected GitHub repository or GitHub's official release asset CDN.
 */
export function isTrustedApkDownloadUrl(rawUrl: unknown): rawUrl is string {
  if (typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;

    const host = parsed.hostname.toLowerCase();
    if (host === "github.com") {
      const expectedPrefix = `/${GITHUB_OWNER}/${GITHUB_REPO}/releases/download/`;
      return parsed.pathname.toLowerCase().startsWith(expectedPrefix.toLowerCase());
    }

    // GitHub redirects release asset downloads through *.githubusercontent.com
    if (
      host === "objects.githubusercontent.com" ||
      host === "release-assets.githubusercontent.com" ||
      host.endsWith(".githubusercontent.com")
    ) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Selects the first valid .apk asset from GitHub release assets.
 * Explicitly rejects source archives (.zip, .tar.gz) and untrusted URLs.
 */
export function selectApkAsset(assets: unknown): ApkAssetInfo | null {
  if (!Array.isArray(assets)) return null;

  for (const item of assets) {
    if (!item || typeof item !== "object") continue;
    const asset = item as GitHubAssetRaw;
    if (typeof asset.name !== "string") continue;

    const lowerName = asset.name.trim().toLowerCase();
    if (!lowerName.endsWith(".apk")) continue;
    if (!isTrustedApkDownloadUrl(asset.browser_download_url)) continue;

    const size =
      typeof asset.size === "number" && Number.isFinite(asset.size) && asset.size >= 0
        ? asset.size
        : 0;

    return {
      name: asset.name.trim(),
      size,
      downloadUrl: asset.browser_download_url,
    };
  }

  return null;
}

/**
 * Parses a GitHub Releases API payload into a normalized ApkReleaseResponse.
 */
export function parseGitHubReleasePayload(
  raw: unknown,
  checkedAt = new Date().toISOString()
): ApkReleaseResponse {
  if (!raw || typeof raw !== "object") {
    return {
      status: "unavailable",
      version: null,
      tag: null,
      releaseName: null,
      publishedAt: null,
      releaseNotes: null,
      releaseUrl: GITHUB_RELEASES_PAGE,
      apk: null,
      checkedAt,
      message: "Malformed release response received from GitHub.",
    };
  }

  const data = raw as GitHubReleaseRaw;

  // Reject unverified drafts or prereleases
  if (data.draft === true || data.prerelease === true) {
    return {
      status: "coming_soon",
      version: null,
      tag: null,
      releaseName: null,
      publishedAt: null,
      releaseNotes: null,
      releaseUrl: GITHUB_RELEASES_PAGE,
      apk: null,
      checkedAt,
      message: "No stable Android release published yet.",
    };
  }

  const tag =
    typeof data.tag_name === "string" && data.tag_name.trim()
      ? data.tag_name.trim()
      : null;
  const version = tag ? tag.replace(/^v/i, "") : null;
  const releaseName =
    typeof data.name === "string" && data.name.trim()
      ? data.name.trim()
      : tag;
  const publishedAt =
    typeof data.published_at === "string" && data.published_at.trim()
      ? data.published_at.trim()
      : null;
  const releaseNotes =
    typeof data.body === "string" && data.body.trim()
      ? data.body.trim().slice(0, 1200)
      : null;
  const releaseUrl = isTrustedReleasePageUrl(data.html_url)
    ? data.html_url
    : GITHUB_RELEASES_PAGE;

  const apk = selectApkAsset(data.assets);

  if (!apk) {
    return {
      status: "no_apk",
      version,
      tag,
      releaseName,
      publishedAt,
      releaseNotes,
      releaseUrl,
      apk: null,
      checkedAt,
      message: "Release published without an attached APK asset.",
    };
  }

  return {
    status: "available",
    version,
    tag,
    releaseName,
    publishedAt,
    releaseNotes,
    releaseUrl,
    apk,
    checkedAt,
  };
}

/**
 * Fetches the latest stable Android APK release from GitHub Releases with caching and graceful fallback.
 */
export async function fetchLatestApkRelease(options?: {
  forceRefresh?: boolean;
  fetcher?: typeof fetch;
}): Promise<ApkReleaseResponse> {
  const now = Date.now();
  const forceRefresh = Boolean(options?.forceRefresh);
  const fetcher = options?.fetcher ?? fetch;

  const cacheAge = now - cache.latestAt;
  const withinTtl = cache.latest !== null && cacheAge < CACHE_TTL_MS;
  const withinCooldown = cache.latest !== null && cacheAge < FORCE_REFRESH_COOLDOWN_MS;

  if ((withinTtl && !forceRefresh) || (forceRefresh && withinCooldown)) {
    return {
      ...cache.latest!,
      cached: true,
    };
  }

  const checkedAt = new Date(now).toISOString();

  try {
    const res = await fetcher(GITHUB_RELEASES_API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "DROP-Website/1.0",
      },
      signal: AbortSignal.timeout(4500),
      next: { revalidate: 300 },
    });

    if (res.status === 404) {
      const comingSoon: ApkReleaseResponse = {
        status: "coming_soon",
        version: null,
        tag: null,
        releaseName: null,
        publishedAt: null,
        releaseNotes: null,
        releaseUrl: GITHUB_RELEASES_PAGE,
        apk: null,
        checkedAt,
        message: "Android app coming soon.",
      };
      cache.latest = comingSoon;
      cache.latestAt = now;
      return comingSoon;
    }

    if (!res.ok) {
      if (cache.lastValidApk) {
        return {
          ...cache.lastValidApk,
          cached: true,
          stale: true,
        };
      }
      return {
        status: "unavailable",
        version: null,
        tag: null,
        releaseName: null,
        publishedAt: null,
        releaseNotes: null,
        releaseUrl: GITHUB_RELEASES_PAGE,
        apk: null,
        checkedAt,
        message:
          res.status === 403 || res.status === 429
            ? "GitHub API rate limit reached. Check releases directly on GitHub."
            : "Unable to check latest release right now.",
      };
    }

    const rawJson: unknown = await res.json();
    const parsed = parseGitHubReleasePayload(rawJson, checkedAt);

    if (parsed.status === "unavailable" && cache.lastValidApk) {
      return {
        ...cache.lastValidApk,
        cached: true,
        stale: true,
      };
    }

    cache.latest = parsed;
    cache.latestAt = now;
    if (parsed.status === "available" && parsed.apk) {
      cache.lastValidApk = parsed;
    }
    return parsed;
  } catch {
    if (cache.lastValidApk) {
      return {
        ...cache.lastValidApk,
        cached: true,
        stale: true,
      };
    }
    return {
      status: "unavailable",
      version: null,
      tag: null,
      releaseName: null,
      publishedAt: null,
      releaseNotes: null,
      releaseUrl: GITHUB_RELEASES_PAGE,
      apk: null,
      checkedAt,
      message: "Unable to reach GitHub Releases right now.",
    };
  }
}

/**
 * Resets internal cache (used in automated tests).
 */
export function _resetApkReleaseCacheForTests() {
  cache.latest = null;
  cache.latestAt = 0;
  cache.lastValidApk = null;
}
