import { NextResponse } from "next/server";

const GITHUB_RELEASES_API =
  "https://api.github.com/repos/ikykalok/Drop-App/releases/latest";
const REPO_RELEASES_URL = "https://github.com/ikykalok/Drop-App/releases";

export interface ApkReleaseResponse {
  status: "available" | "no_apk" | "coming_soon" | "unavailable";
  version: string | null;
  tag: string | null;
  releaseName: string | null;
  publishedAt: string | null;
  releaseUrl: string;
  apk: {
    name: string;
    size: number;
    downloadUrl: string;
  } | null;
  message?: string;
}

interface GitHubAsset {
  name?: string;
  size?: number;
  browser_download_url?: string;
}

interface GitHubRelease {
  tag_name?: string;
  name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubAsset[];
}

export const revalidate = 300;

export async function GET() {
  try {
    const res = await fetch(GITHUB_RELEASES_API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "DROP-Website/1.0",
      },
      next: { revalidate: 300 },
    });

    if (res.status === 404) {
      const payload: ApkReleaseResponse = {
        status: "coming_soon",
        version: null,
        tag: null,
        releaseName: null,
        publishedAt: null,
        releaseUrl: REPO_RELEASES_URL,
        apk: null,
        message: "First Android release is coming soon.",
      };
      return NextResponse.json(payload, {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      });
    }

    if (!res.ok) {
      const payload: ApkReleaseResponse = {
        status: "unavailable",
        version: null,
        tag: null,
        releaseName: null,
        publishedAt: null,
        releaseUrl: REPO_RELEASES_URL,
        apk: null,
        message:
          res.status === 403 || res.status === 429
            ? "GitHub release check is temporarily rate-limited. Check releases directly on GitHub."
            : "Unable to check latest release right now.",
      };
      return NextResponse.json(payload, {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      });
    }

    const data = (await res.json()) as GitHubRelease;
    const tag = data.tag_name ?? null;
    const version = tag ? tag.replace(/^v/i, "") : null;
    const assets = Array.isArray(data.assets) ? data.assets : [];
    const apkAsset = assets.find(
      (a) =>
        typeof a.name === "string" &&
        a.name.toLowerCase().endsWith(".apk") &&
        typeof a.browser_download_url === "string"
    );

    if (!apkAsset || !apkAsset.browser_download_url || !apkAsset.name) {
      const payload: ApkReleaseResponse = {
        status: "no_apk",
        version,
        tag,
        releaseName: data.name ?? tag,
        publishedAt: data.published_at ?? null,
        releaseUrl: data.html_url ?? REPO_RELEASES_URL,
        apk: null,
        message: "Release published without an attached APK asset.",
      };
      return NextResponse.json(payload, {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      });
    }

    const payload: ApkReleaseResponse = {
      status: "available",
      version,
      tag,
      releaseName: data.name ?? tag,
      publishedAt: data.published_at ?? null,
      releaseUrl: data.html_url ?? REPO_RELEASES_URL,
      apk: {
        name: apkAsset.name,
        size: typeof apkAsset.size === "number" ? apkAsset.size : 0,
        downloadUrl: apkAsset.browser_download_url,
      },
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch {
    const payload: ApkReleaseResponse = {
      status: "unavailable",
      version: null,
      tag: null,
      releaseName: null,
      publishedAt: null,
      releaseUrl: REPO_RELEASES_URL,
      apk: null,
      message: "Unable to reach GitHub Releases right now.",
    };
    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  }
}
