"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Coffee,
  HardDrive,
  Lock,
  ShieldOff,
  Star,
  UserX,
  WifiOff,
} from "lucide-react";
import {
  CATEGORIES,
  getToolBySlug,
  getToolsByCategory,
  MOST_USED_SLUGS,
  QUICK_ACTION_SLUGS,
} from "@/lib/catalog";
import type { CategoryId } from "@/lib/catalog-types";
import {
  isTrustedApkDownloadUrl,
  type ApkReleaseResponse,
} from "@/lib/github-releases";
import { formatNumberLocale, formatTemplate, localizePath } from "@/lib/i18n";
import { formatBytes } from "@/lib/storage";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell, SOCIAL_LINKS } from "@/components/jellykit/AppShell";
import { CategoryIcon, DropLogo } from "@/components/jellykit/CategoryIcon";
import { FeaturedPreview } from "@/components/jellykit/FeaturedPreview";
import { UniversalDropzone } from "@/components/jellykit/UniversalDropzone";

const COMMON_TASK_SLUGS = [
  "jpg-to-png",
  "png-to-jpg",
  "webp-to-jpg",
  "webp-to-png",
  "remove-background",
  "pdf-to-jpg",
  "pdf-sign",
  "pdf-protect",
  "pdf-watermark",
  "pdf-to-text",
  "svg-to-png",
];

interface ArcItemConfig {
  id: CategoryId;
  variant: "solid" | "charcoal" | "paper";
  tiltClass: string;
  tipTiltClass: string;
  offsetClass: string;
  tipKey:
    | "arcImagesTip"
    | "arcPdfTip"
    | "arcDataTip"
    | "arcDeveloperTip"
    | "arcTextTip"
    | "arcFilesTip"
    | "arcSecurityTip"
    | "arcMediaTip";
}

const HERO_ARC_CONFIG: ArcItemConfig[] = [
  {
    id: "images",
    variant: "solid",
    tiltClass: "-rotate-[15deg]",
    tipTiltClass: "-rotate-[6deg]",
    offsetClass: "sm:translate-y-7",
    tipKey: "arcImagesTip",
  },
  {
    id: "pdf",
    variant: "charcoal",
    tiltClass: "-rotate-[10deg]",
    tipTiltClass: "-rotate-[4deg]",
    offsetClass: "sm:translate-y-3.5",
    tipKey: "arcPdfTip",
  },
  {
    id: "data",
    variant: "paper",
    tiltClass: "-rotate-[5deg]",
    tipTiltClass: "-rotate-[2deg]",
    offsetClass: "sm:translate-y-1",
    tipKey: "arcDataTip",
  },
  {
    id: "developer",
    variant: "charcoal",
    tiltClass: "-rotate-[2deg]",
    tipTiltClass: "-rotate-[1deg]",
    offsetClass: "sm:translate-y-0",
    tipKey: "arcDeveloperTip",
  },
  {
    id: "text",
    variant: "paper",
    tiltClass: "rotate-[2deg]",
    tipTiltClass: "rotate-[1deg]",
    offsetClass: "sm:translate-y-0",
    tipKey: "arcTextTip",
  },
  {
    id: "files",
    variant: "solid",
    tiltClass: "rotate-[5deg]",
    tipTiltClass: "rotate-[2deg]",
    offsetClass: "sm:translate-y-1",
    tipKey: "arcFilesTip",
  },
  {
    id: "security",
    variant: "charcoal",
    tiltClass: "rotate-[10deg]",
    tipTiltClass: "rotate-[4deg]",
    offsetClass: "sm:translate-y-3.5",
    tipKey: "arcSecurityTip",
  },
  {
    id: "media",
    variant: "paper",
    tiltClass: "rotate-[15deg]",
    tipTiltClass: "rotate-[6deg]",
    offsetClass: "sm:translate-y-7",
    tipKey: "arcMediaTip",
  },
];

function AndroidRobotIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.523 15.341a1.003 1.003 0 0 1-1.002-1.002c0-.553.449-1.002 1.002-1.002s1.002.449 1.002 1.002a1.003 1.003 0 0 1-1.002 1.002zm-11.046 0a1.003 1.003 0 0 1-1.002-1.002c0-.553.449-1.002 1.002-1.002s1.002.449 1.002 1.002a1.003 1.003 0 0 1-1.002 1.002zm11.404-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152l-2.022 3.503a11.43 11.43 0 0 0-5.136-1.198c-1.855 0-3.606.438-5.136 1.198L4.842 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.76h24c-.343-4.102-2.688-7.574-6.119-9.439z" />
    </svg>
  );
}

export default function HomePage() {
  const { locale, t, favorites, recentFiles, recentTools, showToast } = useApp();
  const router = useRouter();
  const [downloadingApk, setDownloadingApk] = useState(false);

  const lp = (path: string) => localizePath(path, locale);
  const quickTools = QUICK_ACTION_SLUGS.map(getToolBySlug).filter(Boolean);
  const mostUsedTools = MOST_USED_SLUGS.map(getToolBySlug).filter(Boolean);
  const commonTasks = COMMON_TASK_SLUGS.map(getToolBySlug).filter(Boolean);
  const favoriteTools = favorites.map(getToolBySlug).filter(Boolean);
  const recentToolItems = recentTools
    .slice(0, 8)
    .map((r) => getToolBySlug(r.slug))
    .filter(Boolean);

  const showcaseCategories = CATEGORIES.filter((c) => c.id !== "career");
  const privacyTools = getToolsByCategory("security").slice(0, 8);

  const handleDirectAndroidDownload = async () => {
    if (downloadingApk) return;
    setDownloadingApk(true);
    try {
      const res = await fetch("/api/apk-release", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as ApkReleaseResponse;
      if (
        data.status === "available" &&
        data.apk &&
        data.apk.name.toLowerCase().endsWith(".apk") &&
        isTrustedApkDownloadUrl(data.apk.downloadUrl)
      ) {
        const a = document.createElement("a");
        a.href = data.apk.downloadUrl;
        a.download = data.apk.name;
        a.rel = "noopener noreferrer";
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        showToast(t.homepage.androidComingSoon);
        router.push(lp("/download/"));
      }
    } catch {
      showToast(t.homepage.androidComingSoon);
      router.push(lp("/download/"));
    } finally {
      setDownloadingApk(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-16">
        {/* Above-the-Fold Hero: Image 4 Monumental Editorial Left + Compact Trimmed Drop Box Right */}
        <section className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-6 items-center">
            {/* Left Editorial Stage (Inspired by Notype Image 4) */}
            <div className="flex flex-col items-center text-center space-y-5">
              {/* Spaced Eyebrow */}
              <div className="text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.2em] text-[var(--ink-3)]">
                {t.homepage.heroEyebrow} · {t.common.freeToolsBadge}
              </div>

              {/* Monumental DROP Wordmark with Architectural Drafting Lines + Tilted Mini Badge */}
              <div className="relative inline-flex items-center justify-center px-8 sm:px-14 py-2">
                {/* Extended Drafting Gridlines */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-x-0 top-1.5 border-t border-[var(--line-mid)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-x-0 bottom-1.5 border-t border-[var(--line-mid)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-y-0 start-4 border-s border-[var(--line-mid)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-y-0 end-4 border-e border-[var(--line-mid)]"
                />
                {/* Corner Anchor Nodes */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute top-[3px] start-[13px] w-1.5 h-1.5 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute top-[3px] end-[13px] w-1.5 h-1.5 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute bottom-[3px] start-[13px] w-1.5 h-1.5 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute bottom-[3px] end-[13px] w-1.5 h-1.5 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
                />

                {/* Tilted Framed Mini Badge (Upper-Right, echoing Image 4) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute -top-2 -end-5 w-10 h-10 rounded-[8px] border border-[var(--edge-strong)] bg-[var(--paper)] p-1 items-center justify-center rotate-[8deg] shadow-[var(--sh-sm)]"
                >
                  <div className="w-full h-full rounded-[5px] bg-[#034f46] text-[#efeadf] flex items-center justify-center font-mono text-[11px] font-bold">
                    548
                  </div>
                </div>

                <div className="display text-[64px] sm:text-[84px] xl:text-[96px] leading-[0.95] text-[var(--primary)] tracking-tight select-none">
                  {t.common.brand}
                </div>
              </div>

              {/* Headline Row with Flanking Left Image-6 Mini Frame + Drafting Guide */}
              <div className="relative w-full max-w-[600px] px-4 sm:px-6 py-2.5 border border-[var(--line-mid)]">
                {/* Corner Nodes */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -start-1 w-2 h-2 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -end-1 w-2 h-2 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 -start-1 w-2 h-2 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 -end-1 w-2 h-2 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
                />

                {/* Flanking Left Framed Image 6 Badge (echoing Notype's envelope icon) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute -start-7 top-1/2 -translate-y-1/2 -rotate-[9deg] rounded-[10px] border border-[var(--edge-strong)] bg-[var(--surface)] p-1 shadow-[var(--sh-sm)]"
                >
                  <DropLogo size={30} />
                </div>

                <h1 className="headline-editorial text-[26px] sm:text-[36px] xl:text-[42px] leading-[1.22] text-[var(--ink)]">
                  {t.homepage.heroTitle1} {t.homepage.heroTitle2}{" "}
                  <span className="text-[var(--primary)]">
                    {t.homepage.heroHighlight} {t.homepage.heroBrowser}
                  </span>
                </h1>
              </div>

              {/* Exact Hero CTA Row: Direct Android APK + Buy Me a Coffee + See how it works */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleDirectAndroidDownload}
                  disabled={downloadingApk}
                  className="h-11 px-5 rounded-full btn-editorial-primary text-[13.5px] inline-flex items-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  <AndroidRobotIcon className="w-4 h-4 shrink-0" />
                  <span>{t.homepage.downloadFreeAndroid}</span>
                </button>

                <a
                  href={SOCIAL_LINKS.coffee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 rounded-full btn-editorial-secondary text-[13.5px] inline-flex items-center gap-2"
                >
                  <Coffee className="w-4 h-4 text-[var(--primary)]" />
                  <span>{t.navigation.buyMeCoffee}</span>
                </a>

                <a
                  href="#privacy-manifesto"
                  className="px-2.5 py-2 btn-editorial-tertiary text-[13.5px]"
                >
                  {t.homepage.howItWorks}
                </a>
              </div>

              {/* Concise Supporting Copy (Image 4 proportion) */}
              <div className="space-y-1 max-w-[520px]">
                <p className="text-[13.5px] sm:text-[14.5px] text-[var(--ink-2)] leading-relaxed">
                  <strong className="text-[var(--ink)] font-bold">
                    {t.homepage.heroLead}
                  </strong>{" "}
                  {t.homepage.heroLeadDesc}
                </p>
                <p className="text-[11.5px] text-[var(--ink-3)] leading-relaxed">
                  {t.homepage.heroSub}
                </p>
              </div>
            </div>

            {/* Right Column: Trimmed Compact Universal Drop Box (Above the Fold, Venom untouched) */}
            <div className="w-full max-w-[430px] mx-auto lg:ms-auto overflow-visible">
              <UniversalDropzone />
            </div>
          </div>

          {/* Curved 8-Category Icon Arc with Angled 3–4 Word Hover Tooltips (Images 3, 4 & 5) */}
          <div className="max-w-[960px] mx-auto pt-3">
            <div className="relative rounded-t-[28px] sm:rounded-t-[9999px] border-t border-x border-[var(--line-soft)] bg-[#e7e2d3]/70 dark:bg-[#1f2422]/75 px-4 sm:px-10 pt-10 pb-7">
              <div className="grid grid-cols-4 sm:flex sm:flex-nowrap items-end justify-center gap-x-3 gap-y-6 sm:gap-5 md:gap-7">
                {HERO_ARC_CONFIG.map((item) => {
                  const cat = CATEGORIES.find((c) => c.id === item.id);
                  if (!cat) return null;
                  const catShort =
                    (t.categories as Record<string, string>)[`${cat.id}_short`] ??
                    cat.shortName;
                  const tooltipText = t.homepage[item.tipKey];

                  return (
                    <Link
                      key={cat.id}
                      href={lp(`/${cat.id}/`)}
                      className={`group relative flex flex-col items-center gap-2 focus:outline-none ${item.offsetClass}`}
                    >
                      {/* Angled Dark Pill Tooltip (3–4 words, Image 3) */}
                      <span
                        className={`pointer-events-none hidden sm:inline-block absolute -top-11 z-20 px-3 py-1 rounded-full bg-[#2a2825] text-[#efeadf] text-[11px] font-semibold whitespace-nowrap shadow-md opacity-0 scale-95 translate-y-1.5 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-focus-visible:translate-y-0 ${item.tipTiltClass} arc-icon-spring`}
                      >
                        {tooltipText}
                      </span>

                      <CategoryIcon
                        category={cat.id}
                        size="xl"
                        variant={item.variant}
                        className={`${item.tiltClass} arc-icon-spring group-hover:-translate-y-2.5 group-hover:scale-110 group-hover:rotate-0 group-focus-visible:-translate-y-2.5 group-focus-visible:scale-110 group-focus-visible:rotate-0`}
                      />
                      <span className="text-[11px] font-semibold text-[var(--ink-3)] group-hover:text-[var(--primary)] transition-colors">
                        {catShort}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Category Strip */}
        <section className="lg:hidden -mx-4 px-4 overflow-x-auto flex items-center gap-2 pb-1">
          {CATEGORIES.map((cat) => {
            const catShort =
              (t.categories as Record<string, string>)[`${cat.id}_short`] ??
              cat.shortName;
            return (
              <Link
                key={cat.id}
                href={lp(`/${cat.id}/`)}
                className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--edge)] bg-[var(--surface)] text-[12.5px] font-semibold"
              >
                <CategoryIcon category={cat.id} size="xs" />
                <span>{catShort}</span>
              </Link>
            );
          })}
        </section>

        {/* Quick Actions */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-[var(--edge)] pb-2.5">
            <h2 className="headline-editorial text-[26px] sm:text-[30px]">
              {t.homepage.quickActions}
            </h2>
            <span className="font-mono text-[12px] text-[var(--ink-3)]">01</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
            {quickTools.map((tool) =>
              tool ? (
                <Link
                  key={tool.slug}
                  href={lp(`/tools/${tool.slug}/`)}
                  className="group flex items-center gap-3 p-3.5 nb-card nb-card-hover"
                >
                  <CategoryIcon
                    category={tool.primaryCategory}
                    size="md"
                    className="transition-transform group-hover:-rotate-3"
                  />
                  <span className="text-[13px] font-bold leading-tight line-clamp-2">
                    {tool.name}
                  </span>
                </Link>
              ) : null
            )}
          </div>
        </section>

        {/* Recently Used Bar */}
        {recentToolItems.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="headline-editorial text-[22px] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[var(--primary)]" />
                {t.homepage.recentlyUsed}
              </h2>
              <Link
                href={lp("/recent/")}
                className="btn-editorial-tertiary text-[13px]"
              >
                {t.navigation.recent} →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentToolItems.map((tool) =>
                tool ? (
                  <Link
                    key={tool.slug}
                    href={lp(`/tools/${tool.slug}/`)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--primary)] text-[12.5px] font-semibold press"
                  >
                    <CategoryIcon category={tool.primaryCategory} size="xs" />
                    <span>{tool.name}</span>
                  </Link>
                ) : null
              )}
            </div>
          </section>
        )}

        {/* Recent Files + Favorite Tools */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.85fr] gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="headline-editorial text-[24px]">{t.homepage.recentFiles}</h2>
              <Link
                href={lp("/recent/")}
                className="btn-editorial-tertiary text-[13px]"
              >
                {t.navigation.recent} →
              </Link>
            </div>

            {recentFiles.length === 0 ? (
              <div className="rounded-[20px] border border-dashed border-[var(--edge-strong)] bg-[var(--surface)] stripes p-6 min-h-[180px] flex flex-col justify-center">
                <div className="font-bold text-[17px]">
                  {t.homepage.nothingHereYet}
                </div>
                <p className="mt-1.5 text-[14px] text-[var(--ink-2)] max-w-[440px]">
                  {t.homepage.recentFilesDesc}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recentFiles.slice(0, 4).map((f) => (
                  <Link
                    key={f.id}
                    href={lp(f.toolSlug ? `/tools/${f.toolSlug}/` : "/recent/")}
                    className="flex items-center gap-3 p-3.5 nb-card nb-card-hover"
                  >
                    {f.thumbnailDataUrl ? (
                      <img
                        src={f.thumbnailDataUrl}
                        alt={f.name}
                        className="w-11 h-11 rounded-[8px] object-cover border border-[var(--edge)]"
                      />
                    ) : (
                      <CategoryIcon category="files" size="md" />
                    )}
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-bold truncate">
                        <bdi>{f.name}</bdi>
                      </div>
                      <div className="text-[11.5px] text-[var(--ink-3)]">
                        {formatBytes(f.size)}
                        {f.toolSlug ? ` · ${f.toolSlug}` : ""}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="headline-editorial text-[24px]">{t.homepage.yourTools}</h2>
              <Link
                href={lp("/favorites/")}
                className="btn-editorial-tertiary text-[13px]"
              >
                {t.navigation.favorites} →
              </Link>
            </div>

            {favoriteTools.length === 0 ? (
              <div className="nb-card p-6 min-h-[180px] flex flex-col justify-center">
                <div className="w-9 h-9 rounded-[8px] border border-[var(--edge)] bg-[var(--paper-2)] text-[var(--primary)] flex items-center justify-center mb-3">
                  <Star className="w-4 h-4" />
                </div>
                <div className="font-bold text-[16px]">
                  {t.homepage.pinFavorites}
                </div>
                <p className="mt-1 text-[13px] text-[var(--ink-2)]">
                  {t.homepage.pinFavoritesDesc}
                </p>
              </div>
            ) : (
              <div className="nb-card p-3 space-y-1.5">
                {favoriteTools.slice(0, 4).map((tItem) =>
                  tItem ? (
                    <Link
                      key={tItem.slug}
                      href={lp(`/tools/${tItem.slug}/`)}
                      className="flex items-center gap-2.5 p-2 rounded-[var(--r)] hover:bg-[var(--paper-2)] transition-colors"
                    >
                      <CategoryIcon category={tItem.primaryCategory} size="sm" />
                      <span className="text-[13px] font-bold truncate">
                        {tItem.name}
                      </span>
                    </Link>
                  ) : null
                )}
              </div>
            )}
          </div>
        </section>

        {/* Popular Tools (Most Used) */}
        <section className="space-y-4 below-fold-band">
          <div className="flex items-baseline justify-between border-b border-[var(--edge)] pb-2.5">
            <h2 className="headline-editorial text-[26px] sm:text-[30px]">
              {t.homepage.popularTools}
            </h2>
            <span className="text-[12.5px] font-mono text-[var(--ink-3)]">
              02 · {t.homepage.top16Label}
            </span>
          </div>
          <div className="nb-card grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 overflow-hidden">
            {mostUsedTools.map((tool, i) => {
              if (!tool) return null;
              const num = String(i + 1).padStart(2, "0");
              const catShort =
                (t.categories as Record<string, string>)[
                  `${tool.primaryCategory}_short`
                ] ?? tool.primaryCategory;
              return (
                <Link
                  key={tool.slug}
                  href={lp(`/tools/${tool.slug}/`)}
                  className="flex items-center gap-3.5 px-4 py-3 bg-[var(--surface)] hover:bg-[var(--surface-2)] transition-colors border-b border-[var(--line-soft)]"
                >
                  <span className="font-mono text-[13px] font-bold text-[var(--primary)] w-6 shrink-0 tabular-nums">
                    {num}
                  </span>
                  <CategoryIcon category={tool.primaryCategory} size="md" />
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold truncate">
                      {tool.name}
                    </div>
                    <div className="text-[12px] text-[var(--ink-3)]">
                      {catShort}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Common Tasks */}
        <section className="space-y-3 below-fold-band">
          <h2 className="headline-editorial text-[24px]">{t.homepage.commonTasks}</h2>
          <div className="flex flex-wrap gap-2">
            {commonTasks.map((tool) =>
              tool ? (
                <Link
                  key={tool.slug}
                  href={lp(`/tools/${tool.slug}/`)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--primary)] hover:text-[var(--primary)] text-[12.5px] font-semibold press"
                >
                  <CategoryIcon category={tool.primaryCategory} size="xs" />
                  <span>{tool.name}</span>
                </Link>
              ) : null
            )}
          </div>
        </section>

        {/* Browse by Category */}
        <section className="space-y-4 below-fold-band">
          <div className="flex items-baseline justify-between border-b border-[var(--edge)] pb-2.5">
            <h2 className="headline-editorial text-[26px] sm:text-[30px]">
              {t.homepage.browseByCategory}
            </h2>
            <span className="font-mono text-[12px] text-[var(--ink-3)]">03</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {showcaseCategories.map((cat) => {
              const catShort =
                (t.categories as Record<string, string>)[`${cat.id}_short`] ??
                cat.shortName;
              return (
                <Link
                  key={cat.id}
                  href={lp(`/${cat.id}/`)}
                  data-cat={cat.id}
                  className="p-4 nb-card nb-card-hover flex flex-col justify-between gap-5"
                >
                  <div className="flex items-center justify-between">
                    <CategoryIcon category={cat.id} size="md" />
                    <span className="font-mono text-[13px] font-bold text-[var(--primary)] tabular-nums">
                      {formatNumberLocale(cat.count, locale)}
                    </span>
                  </div>
                  <div className="font-bold text-[14px]">{catShort}</div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Category Showcase Bands */}
        <div className="space-y-14 pt-2">
          {showcaseCategories.map((cat) => {
            const catTools = getToolsByCategory(cat.id);
            const catName =
              (t.categories as Record<string, string>)[`${cat.id}_name`] ??
              cat.name;
            const catShort =
              (t.categories as Record<string, string>)[`${cat.id}_short`] ??
              cat.shortName;
            const catDesc =
              (t.categories as Record<string, string>)[`${cat.id}_desc`] ??
              cat.description;
            const featured = cat.featured
              .slice(0, 2)
              .map(getToolBySlug)
              .filter(Boolean);
            const rest = catTools
              .filter((item) => !cat.featured.slice(0, 2).includes(item.slug))
              .slice(0, 6);

            return (
              <section
                key={cat.id}
                data-cat={cat.id}
                className="space-y-5 pt-8 border-t border-[var(--edge)] below-fold-band"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[12px] font-bold">
                      <span className="px-2 py-0.5 rounded-[4px] border border-[var(--edge)] bg-[var(--paper-2)] text-[var(--primary)] font-mono">
                        {cat.num}
                      </span>
                      <span className="text-[var(--ink-3)]">{catShort}</span>
                    </div>
                    <h2 className="headline-editorial text-[28px] sm:text-[34px]">
                      {catName}
                    </h2>
                    <p className="text-[14px] text-[var(--ink-2)]">
                      {catDesc}
                    </p>
                  </div>

                  <Link
                    href={lp(`/${cat.id}/`)}
                    className="inline-flex items-center gap-3 group"
                  >
                    <div className="text-end">
                      <div className="font-mono text-[22px] font-bold leading-none text-[var(--primary)] tabular-nums">
                        {formatNumberLocale(cat.count, locale)}
                      </div>
                      <div className="text-[11px] text-[var(--ink-3)]">
                        {t.navigation.tools}
                      </div>
                    </div>
                    <span className="w-10 h-10 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-4 h-4 rtl-flip" />
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {featured.map((tool) =>
                    tool ? (
                      <Link
                        key={tool.slug}
                        href={lp(`/tools/${tool.slug}/`)}
                        className="nb-card nb-card-hover overflow-hidden flex flex-col justify-between"
                      >
                        <div className="min-h-[150px] bg-[var(--surface-2)] border-b border-[var(--edge)] px-6 py-6 flex flex-col justify-between stripes">
                          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ink-3)] mb-3">
                            <span>{catShort}</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--edge)] text-[var(--primary)]">
                              {t.homepage.featured}
                            </span>
                          </div>
                          <div className="flex items-center justify-center flex-1">
                            <FeaturedPreview slug={tool.slug} category={cat.id} />
                          </div>
                        </div>
                        <div className="p-4 space-y-2">
                          <div className="flex items-center gap-2.5">
                            <CategoryIcon category={cat.id} size="sm" />
                            <span className="font-bold text-[15.5px]">
                              {tool.name}
                            </span>
                          </div>
                          <p className="text-[13px] text-[var(--ink-2)] line-clamp-2">
                            {tool.description}
                          </p>
                          <div className="pt-1 text-end text-[12.5px] font-bold text-[var(--primary)]">
                            {t.common.openAction} →
                          </div>
                        </div>
                      </Link>
                    ) : null
                  )}

                  <div className="nb-card divide-y divide-[var(--line-soft)] flex flex-col justify-between overflow-hidden">
                    <div className="divide-y divide-[var(--line-soft)]">
                      {rest.map((tool) => (
                        <Link
                          key={tool.slug}
                          href={lp(`/tools/${tool.slug}/`)}
                          className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[var(--surface-2)] transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <CategoryIcon category={cat.id} size="sm" />
                            <div className="min-w-0">
                              <div className="text-[13.5px] font-bold truncate">
                                {tool.name}
                              </div>
                              <div className="text-[11.5px] text-[var(--ink-3)] truncate">
                                {tool.description}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-3)] shrink-0 rtl-flip" />
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={lp(`/${cat.id}/`)}
                      className="px-4 py-3 text-[12.5px] font-bold text-[var(--primary)] bg-[var(--surface-2)] hover:underline border-t border-[var(--edge)]"
                    >
                      {formatTemplate(t.common.allToolsLink, {
                        count: formatNumberLocale(cat.count, locale),
                        category: catShort,
                      })}{" "}
                      →
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Privacy Editorial Manifesto Block (Target for "See how it works") */}
        <section
          id="privacy-manifesto"
          data-cat="security"
          className="nb-card overflow-hidden grid grid-cols-1 lg:grid-cols-2 scroll-mt-24 below-fold-band"
        >
          <div className="bg-[var(--primary)] text-[#efeadf] p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-e border-[var(--edge)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-bold">
                <span className="px-2 py-0.5 rounded-[4px] border border-[#efeadf]/35 bg-[#162f2b] text-[#efeadf] font-mono">
                  12
                </span>
                <span className="text-[#efeadf]/90">{t.homepage.privacyTag}</span>
              </div>

              <h2 className="headline-editorial text-[32px] sm:text-[42px] leading-[1.12] text-[#ffffff]">
                {t.homepage.privacyHeading1} {t.homepage.privacyHeading2}{" "}
                <span className="underline decoration-[#efeadf]/60 underline-offset-4">
                  {t.homepage.privacyHighlight}
                </span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-[13px]">
                <div className="flex items-start gap-2.5">
                  <ShieldOff className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-[#ffffff]">{t.homepage.noUploads}</div>
                    <p className="text-[#efeadf]/80">{t.homepage.noUploadsDesc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <UserX className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-[#ffffff]">{t.homepage.noAccount}</div>
                    <p className="text-[#efeadf]/80">{t.homepage.noAccountDesc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-[#ffffff]">{t.homepage.noCloudAi}</div>
                    <p className="text-[#efeadf]/80">{t.homepage.noCloudAiDesc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <WifiOff className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-[#ffffff]">{t.homepage.worksOffline}</div>
                    <p className="text-[#efeadf]/80">{t.homepage.worksOfflineDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Link
                href={lp("/privacy/")}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#efeadf] text-[#2a2825] hover:bg-[#ffffff] font-bold text-[13px] transition-colors"
              >
                <span>{t.homepage.howItWorks}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" />
              </Link>
            </div>
          </div>

          <div className="bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-[12px] font-bold text-[var(--ink-3)] mb-3">
                {t.categories.security_name} · 36
              </div>
              <div className="divide-y divide-[var(--line-soft)]">
                {privacyTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={lp(`/tools/${tool.slug}/`)}
                    className="flex items-center justify-between gap-3 py-2.5 hover:bg-[var(--surface-2)] px-2 -mx-2 rounded-[var(--r)] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CategoryIcon category="security" size="sm" />
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-bold truncate">
                          {tool.name}
                        </div>
                        <div className="text-[11.5px] text-[var(--ink-3)] truncate">
                          {tool.description}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-3)] shrink-0 rtl-flip" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-[var(--edge)] flex items-center justify-between text-[12px] text-[var(--ink-2)]">
              <span className="inline-flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5 text-[var(--primary)]" />
                {t.homepage.indexedDbStorage}
              </span>
              <Link href={lp("/security/")} className="btn-editorial-tertiary text-[12.5px]">
                {t.homepage.allSecurityTools} →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
