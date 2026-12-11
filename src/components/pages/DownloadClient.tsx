"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Info,
  Laptop,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import { formatTemplate, localizePath } from "@/lib/i18n";
import { formatBytes } from "@/lib/storage";
import {
  GITHUB_RELEASES_PAGE,
  isTrustedApkDownloadUrl,
  type ApkReleaseResponse,
} from "@/lib/github-releases";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";
import { DropLogo } from "@/components/jellykit/CategoryIcon";

type PlatformId = "android" | "windows" | "macos" | "linux";

const CLIENT_CACHE_KEY = "drop_apk_release_cache_v1";

function readCachedRelease(): ApkReleaseResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CLIENT_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ApkReleaseResponse;
    if (
      parsed &&
      parsed.status === "available" &&
      parsed.apk &&
      isTrustedApkDownloadUrl(parsed.apk.downloadUrl) &&
      parsed.apk.name.toLowerCase().endsWith(".apk")
    ) {
      return parsed;
    }
  } catch {
    // ignore corrupt localStorage
  }
  return null;
}

function writeCachedRelease(data: ApkReleaseResponse) {
  if (typeof window === "undefined") return;
  try {
    if (
      data.status === "available" &&
      data.apk &&
      isTrustedApkDownloadUrl(data.apk.downloadUrl)
    ) {
      localStorage.setItem(CLIENT_CACHE_KEY, JSON.stringify(data));
    }
  } catch {
    // ignore quota errors
  }
}

export function DownloadClient() {
  const { locale, t } = useApp();
  const lp = (path: string) => localizePath(path, locale);
  const d = t.download;

  const [platform, setPlatform] = useState<PlatformId>("android");
  const [release, setRelease] = useState<ApkReleaseResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadRelease = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    }

    try {
      const url = forceRefresh
        ? "/api/apk-release?refresh=1"
        : "/api/apk-release";
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as ApkReleaseResponse;

      if (data.status === "available" && data.apk) {
        writeCachedRelease(data);
        setRelease(data);
      } else if (data.status === "unavailable") {
        const cached = readCachedRelease();
        setRelease(cached ? { ...cached, cached: true, stale: true } : data);
      } else {
        setRelease(data);
      }
    } catch {
      const cached = readCachedRelease();
      if (cached) {
        setRelease({ ...cached, cached: true, stale: true });
      } else {
        setRelease({
          status: "unavailable",
          version: null,
          tag: null,
          releaseName: null,
          publishedAt: null,
          releaseNotes: null,
          releaseUrl: GITHUB_RELEASES_PAGE,
          apk: null,
          checkedAt: new Date().toISOString(),
          message: d.unavailableMessage,
        });
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [d.unavailableMessage]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/apk-release", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ApkReleaseResponse>;
      })
      .then((data) => {
        if (cancelled) return;
        if (data.status === "available" && data.apk) {
          writeCachedRelease(data);
          setRelease(data);
        } else if (data.status === "unavailable") {
          const cached = readCachedRelease();
          setRelease(cached ? { ...cached, cached: true, stale: true } : data);
        } else {
          setRelease(data);
        }
      })
      .catch(() => {
        if (cancelled) return;
        const cached = readCachedRelease();
        if (cached) {
          setRelease({ ...cached, cached: true, stale: true });
        } else {
          setRelease({
            status: "unavailable",
            version: null,
            tag: null,
            releaseName: null,
            publishedAt: null,
            releaseNotes: null,
            releaseUrl: GITHUB_RELEASES_PAGE,
            apk: null,
            checkedAt: new Date().toISOString(),
            message: d.unavailableMessage,
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [d.unavailableMessage]);

  const hasValidApk =
    release?.status === "available" &&
    release.apk !== null &&
    release.apk.name.toLowerCase().endsWith(".apk") &&
    isTrustedApkDownloadUrl(release.apk.downloadUrl);

  const formattedDate = release?.publishedAt
    ? (() => {
        try {
          return new Intl.DateTimeFormat(locale, {
            year: "numeric",
            month: "short",
            day: "numeric",
          }).format(new Date(release.publishedAt));
        } catch {
          return new Date(release.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
        }
      })()
    : null;

  const platforms: {
    id: PlatformId;
    label: string;
    icon: React.ReactNode;
    available: boolean;
  }[] = [
    {
      id: "android",
      label: d.android,
      icon: <Smartphone className="w-4 h-4" />,
      available: true,
    },
    {
      id: "windows",
      label: d.windows,
      icon: <Monitor className="w-4 h-4" />,
      available: false,
    },
    {
      id: "macos",
      label: d.macos,
      icon: <Laptop className="w-4 h-4" />,
      available: false,
    },
    {
      id: "linux",
      label: d.linux,
      icon: <Terminal className="w-4 h-4" />,
      available: false,
    },
  ];

  const selectedPlatformLabel =
    platforms.find((p) => p.id === platform)?.label ?? d.android;

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <Link href={lp("/")} className="text-[var(--ink-2)] hover:underline">
            {t.navigation.home}
          </Link>
          <span className="text-[var(--ink-4)]">/</span>
          <span className="font-bold text-[var(--ink)]">{d.title}</span>
        </div>
      }
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--yellow)] px-3 py-1 text-[12px] font-extrabold text-[#141414] shadow-[var(--sh-sm)]">
              <Download className="w-3.5 h-3.5" />
              {d.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--mint)] px-3 py-1 text-[12px] font-bold text-[#141414]">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.common.tagline}
            </span>
          </div>

          <h1 className="text-[34px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.05] text-[var(--ink)]">
            {d.title}
          </h1>
          <p className="text-[15.5px] text-[var(--ink-2)] max-w-[640px] leading-relaxed">
            {d.subtitle}
          </p>
        </header>

        {/* Platform Switcher */}
        <section aria-label={d.platformsTitle}>
          <div className="flex flex-wrap items-center gap-2.5">
            {platforms.map((p) => {
              const active = platform === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatform(p.id)}
                  className={cn(
                    "h-10 px-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] font-bold text-[13.5px] inline-flex items-center gap-2 cursor-pointer transition-all",
                    active
                      ? "bg-[var(--yellow)] text-[#141414] shadow-[var(--sh-sm)]"
                      : "bg-[var(--surface)] text-[var(--ink-2)] hover:bg-[var(--paper-2)] hover:text-[var(--ink)]"
                  )}
                >
                  {p.icon}
                  <span>{p.label}</span>
                  {!p.available && (
                    <span className="text-[10.5px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] border border-[var(--edge)] text-[var(--ink-3)] font-semibold">
                      {d.comingSoon}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Platform Content */}
        {platform === "android" ? (
          <div className="space-y-6">
            {/* Main Android APK Card */}
            <section className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh-lg)] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] flex items-center justify-center shrink-0 shadow-[var(--sh-sm)]">
                    <DropLogo size={34} />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-[22px] sm:text-[26px] font-black tracking-[-0.02em] text-[var(--ink)]">
                      {d.androidTitle}
                    </h2>
                    <p className="text-[13.5px] font-semibold text-[var(--ink-3)]">
                      {d.androidTagline}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => loadRelease(true)}
                  disabled={loading || refreshing}
                  className="self-start h-9 px-3 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--surface-2)] text-[12.5px] font-bold text-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw
                    className={cn("w-3.5 h-3.5", refreshing && "animate-spin")}
                  />
                  <span>{refreshing ? d.checking : d.checkUpdates}</span>
                </button>
              </div>

              <p className="text-[14.5px] text-[var(--ink-2)] leading-relaxed">
                {d.androidDescription}
              </p>

              {/* Stale cache notice if GitHub was unreachable */}
              {release?.stale && hasValidApk && (
                <div className="rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--yellow)]/35 px-4 py-2.5 flex items-center gap-2.5 text-[13px] font-semibold text-[var(--ink)]">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>{d.cachedFallbackNotice}</span>
                </div>
              )}

              {/* Release Metadata / Empty State */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-[72px] rounded-[var(--r)] border-2 border-[var(--edge)] bg-[var(--paper-2)] animate-pulse"
                    />
                  ))}
                </div>
              ) : hasValidApk && release?.apk ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
                        {d.latestVersion}
                      </div>
                      <div className="mt-1 text-[17px] font-black text-[var(--ink)] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                        <span>v{release.version ?? release.tag}</span>
                      </div>
                    </div>

                    <div className="rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
                        {d.releaseDate}
                      </div>
                      <div className="mt-1 text-[16px] font-bold text-[var(--ink)]">
                        {formattedDate ?? "—"}
                      </div>
                    </div>

                    <div className="rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
                        {d.fileSize}
                      </div>
                      <div className="mt-1 text-[16px] font-mono font-bold text-[var(--ink)] tabular-nums">
                        {release.apk.size > 0
                          ? formatBytes(release.apk.size)
                          : "—"}
                      </div>
                    </div>
                  </div>

                  <div className="text-[12.5px] font-mono text-[var(--ink-3)] truncate">
                    {release.apk.name}
                  </div>
                </div>
              ) : (
                <div className="rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] p-4 sm:p-5 flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-[var(--ink)] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-[14px] font-extrabold text-[var(--ink)]">
                      {d.comingSoon}
                    </div>
                    <p className="text-[13.5px] text-[var(--ink-2)] leading-relaxed">
                      {release?.status === "no_apk"
                        ? d.noApkMessage
                        : release?.status === "unavailable"
                          ? d.unavailableMessage
                          : d.comingSoonMessage}
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {loading ? (
                  <div className="h-11 w-44 rounded-[var(--r)] bg-[var(--surface-2)] animate-pulse" />
                ) : hasValidApk && release?.apk ? (
                  <a
                    href={release.apk.downloadUrl}
                    download={release.apk.name}
                    rel="noopener noreferrer"
                    className="h-11 px-6 rounded-[var(--r)] bg-[var(--yellow)] text-[#141414] font-extrabold text-[14px] inline-flex items-center gap-2 tactile"
                  >
                    <Download className="w-4 h-4" />
                    <span>{d.downloadApk}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="h-11 px-6 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface-2)] text-[var(--ink-3)] font-bold text-[14px] inline-flex items-center gap-2 cursor-not-allowed opacity-75"
                  >
                    <Download className="w-4 h-4" />
                    <span>{d.comingSoon}</span>
                  </button>
                )}

                <a
                  href={release?.releaseUrl ?? GITHUB_RELEASES_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-bold text-[14px] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{d.viewOnGithub}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-3)]" />
                </a>
              </div>
            </section>

            {/* Installation Instructions & Notice */}
            <section className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] p-6 space-y-4">
              <h3 className="text-[17px] font-black text-[var(--ink)]">
                {d.installTitle}
              </h3>
              <ol className="space-y-2.5 text-[13.5px] text-[var(--ink-2)]">
                {[d.installStep1, d.installStep2, d.installStep3].map(
                  (step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--yellow)] text-[#141414] text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  )
                )}
              </ol>

              <div className="rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] p-3.5 flex items-start gap-2.5 text-[12.5px] text-[var(--ink-2)]">
                <AlertTriangle className="w-4 h-4 text-[var(--warning)] shrink-0 mt-0.5" />
                <p className="leading-relaxed">{d.installNotice}</p>
              </div>
            </section>
          </div>
        ) : (
          /* Future Desktop Platforms (Windows, macOS, Linux) — No fake links */
          <section className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh)] p-6 sm:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] text-[12px] font-bold text-[var(--ink-2)]">
              <span>{d.notYetAvailable}</span>
            </div>

            <h2 className="text-[24px] font-black tracking-[-0.02em] text-[var(--ink)]">
              {formatTemplate(d.desktopComingSoonTitle, {
                platform: selectedPlatformLabel,
              })}
            </h2>

            <p className="text-[14.5px] text-[var(--ink-2)] max-w-[560px] leading-relaxed">
              {formatTemplate(d.desktopComingSoonDesc, {
                platform: selectedPlatformLabel,
              })}
            </p>

            <div className="pt-1">
              <Link
                href={lp("/tools/")}
                className="h-11 px-5 rounded-[var(--r)] bg-[var(--yellow)] text-[#141414] font-extrabold text-[14px] inline-flex items-center gap-2 tactile"
              >
                <span>{d.openWebApp}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
