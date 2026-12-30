"use client";

import React, { useRef, useState } from "react";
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
import { CategoryIcon } from "@/components/jellykit/CategoryIcon";
import { FeaturedPreview } from "@/components/jellykit/FeaturedPreview";
import { SkyHero } from "@/components/jellykit/SkyHero";
import { ToolIcon } from "@/components/jellykit/ToolIcon";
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

const HERO_DOCK_CATEGORIES: ArcItemConfig[] = [
  { id: "images", tipKey: "arcImagesTip" },
  { id: "pdf", tipKey: "arcPdfTip" },
  { id: "data", tipKey: "arcDataTip" },
  { id: "developer", tipKey: "arcDeveloperTip" },
  { id: "text", tipKey: "arcTextTip" },
  { id: "files", tipKey: "arcFilesTip" },
  { id: "security", tipKey: "arcSecurityTip" },
  { id: "media", tipKey: "arcMediaTip" },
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
  const dropSectionRef = useRef<HTMLDivElement>(null);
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

  const scrollToDropZone = () => {
    dropSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
    <AppShell isHeroPage>
      {/* 1. Sticky Sky / Sun / Moon / Starfield Hero */}
      <SkyHero onScrollToDrop={scrollToDropZone} />

      {/* 2. Rising Cloud & Cream/Night Content Curtain */}
      <div
        ref={dropSectionRef}
        id="drop-zone"
        data-nav="light"
        className="zk-curtain pt-[110px] sm:pt-[150px] lg:pt-[180px] pb-16 scroll-mt-0"
      >
        {/* Illustrated Foreground Cloud Bank + Dashed Horizon Trail */}
        <div className="zk-sky-band" aria-hidden="true">
          <svg
            viewBox="0 0 1440 471"
            fill="none"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <path
              d="M 185 110 C 122 185 84 298 62 435"
              stroke="var(--trail-stroke)"
              strokeWidth="1.6"
              strokeDasharray="10 6"
              strokeLinecap="round"
              opacity="0.72"
            />
          </svg>
        </div>

        <div className="relative z-[2] max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Top Rising Stage: Editorial Statement + Universal File Drop Card */}
          <section className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-10 items-center">
              {/* Left Column: Editorial Intro & Quick CTAs */}
              <div className="flex flex-col items-start text-start space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] text-[12px] font-medium text-[var(--ink-2)] shadow-[var(--sh-sm)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--c-gold)] shrink-0" />
                  <span className="font-mono uppercase tracking-[0.06em]">
                    {t.homepage.heroEyebrow}
                  </span>
                  <span className="text-[var(--ink-4)]">·</span>
                  <span className="font-mono text-[var(--primary)] tabular-nums">
                    {t.common.freeToolsBadge}
                  </span>
                </div>

                <div className="space-y-3.5">
                  <h2 className="display-editorial text-[36px] sm:text-[48px] xl:text-[54px] text-[var(--ink)]">
                    {t.homepage.heroTitle1.replace(/\.$/, "")}{" "}
                    {t.homepage.heroTitle2.replace(/\.$/, "")},{" "}
                    <span className="text-[var(--primary)]">
                      {t.homepage.heroHighlight}{" "}
                      {t.homepage.heroBrowser.replace(/\.$/, "")}.
                    </span>
                  </h2>

                  <p className="font-[family-name:var(--font-body)] font-light text-[16px] sm:text-[18px] text-[var(--ink-2)] max-w-[540px] leading-relaxed">
                    <span className="text-[var(--ink)] font-medium">
                      {t.homepage.heroLead}
                    </span>{" "}
                    {t.homepage.heroLeadDesc}
                  </p>
                </div>

                {/* Action Row (Android Direct APK, Buy Me a Coffee, Privacy) */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDirectAndroidDownload}
                    disabled={downloadingApk}
                    className="h-11 px-5 btn-editorial-primary text-[13.5px] inline-flex items-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    <AndroidRobotIcon className="w-4 h-4 shrink-0" />
                    <span>{t.homepage.downloadFreeAndroid}</span>
                  </button>

                  <a
                    href={SOCIAL_LINKS.coffee}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-4 btn-editorial-secondary text-[13.5px] inline-flex items-center gap-2"
                  >
                    <Coffee className="w-4 h-4 text-[var(--primary)]" strokeWidth={1.75} />
                    <span>{t.navigation.buyMeCoffee}</span>
                  </a>

                  <a
                    href="#privacy-manifesto"
                    className="px-3 py-2 btn-editorial-tertiary text-[13.5px]"
                  >
                    {t.homepage.howItWorks}
                  </a>
                </div>

                <p className="text-[13px] text-[var(--ink-3)] max-w-[520px] leading-relaxed">
                  {t.homepage.heroSub}
                </p>
              </div>

              {/* Right Column: Universal File Drop Card (Untouched Venom Button Inside) */}
              <div className="w-full max-w-[460px] mx-auto lg:ms-auto overflow-visible">
                <UniversalDropzone />
              </div>
            </div>

            {/* Category Dock */}
            <div className="pt-2">
              <div className="rounded-[24px] border border-[var(--edge)] bg-[var(--surface)]/85 backdrop-blur-md p-3 sm:p-4 shadow-[var(--sh-sm)]">
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {HERO_DOCK_CATEGORIES.map((item) => {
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
                        data-cat={cat.id}
                        title={tooltipText}
                        className="group relative flex flex-col items-center gap-2 py-2.5 px-2 rounded-[14px] border border-transparent hover:border-[var(--edge)] hover:bg-[var(--surface-2)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
                      >
                        <span className="pointer-events-none hidden lg:inline-block absolute -top-9 z-20 px-2.5 py-1 rounded-full glass-pill text-[var(--ink)] text-[11px] font-medium whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-[opacity,transform] duration-150">
                          {tooltipText}
                        </span>
                        <CategoryIcon category={cat.id} size="md" />
                        <span className="text-[12px] font-medium text-[var(--ink-2)] group-hover:text-[var(--ink)] transition-colors">
                          {catShort}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Quick Actions (01) */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-[var(--edge)] pb-3">
              <h2 className="headline-editorial text-[24px] sm:text-[28px] text-[var(--ink)]">
                {t.homepage.quickActions}
              </h2>
              <span className="font-mono text-[12px] text-[var(--ink-3)] tabular-nums">
                01
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
              {quickTools.map((tool) =>
                tool ? (
                  <Link
                    key={tool.slug}
                    href={lp(`/tools/${tool.slug}/`)}
                    className="group flex items-center gap-3 p-3.5 nb-card nb-card-hover min-w-0"
                  >
                    <ToolIcon
                      slug={tool.slug}
                      category={tool.primaryCategory}
                      size="md"
                    />
                    <span className="min-w-0 text-[12.5px] font-medium leading-snug line-clamp-2 text-[var(--ink)]">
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
                <h2 className="headline-editorial text-[20px] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[var(--primary)]" strokeWidth={1.75} />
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
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] hover:bg-[var(--surface-2)] text-[12.5px] font-medium transition-colors"
                    >
                      <ToolIcon
                        slug={tool.slug}
                        category={tool.primaryCategory}
                        size="xs"
                      />
                      <span>{tool.name}</span>
                    </Link>
                  ) : null
                )}
              </div>
            </section>
          )}

          {/* Recent Files + Pinned Favorites */}
          <section className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.85fr] gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="headline-editorial text-[20px] sm:text-[22px]">
                  {t.homepage.recentFiles}
                </h2>
                <Link
                  href={lp("/recent/")}
                  className="btn-editorial-tertiary text-[13px]"
                >
                  {t.navigation.recent} →
                </Link>
              </div>

              {recentFiles.length === 0 ? (
                <div className="rounded-[20px] border border-dashed border-[var(--edge-strong)] bg-[var(--surface)] p-6 min-h-[168px] flex flex-col justify-center">
                  <div className="font-semibold text-[15px] text-[var(--ink)]">
                    {t.homepage.nothingHereYet}
                  </div>
                  <p className="mt-1 text-[13.5px] text-[var(--ink-2)] max-w-[440px]">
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
                          className="w-10 h-10 rounded-[10px] object-cover border border-[var(--edge)]"
                        />
                      ) : (
                        <ToolIcon
                          slug={f.toolSlug || "file-inspector"}
                          category="files"
                          size="md"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-medium truncate">
                          <bdi>{f.name}</bdi>
                        </div>
                        <div className="font-mono text-[11.5px] text-[var(--ink-3)] tabular-nums">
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
                <h2 className="headline-editorial text-[20px] sm:text-[22px]">
                  {t.homepage.yourTools}
                </h2>
                <Link
                  href={lp("/favorites/")}
                  className="btn-editorial-tertiary text-[13px]"
                >
                  {t.navigation.favorites} →
                </Link>
              </div>

              {favoriteTools.length === 0 ? (
                <div className="nb-card p-6 min-h-[168px] flex flex-col justify-center">
                  <div className="w-9 h-9 rounded-[10px] border border-[var(--edge)] bg-[var(--surface-2)] text-[var(--primary)] flex items-center justify-center mb-3">
                    <Star className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div className="font-semibold text-[15px]">
                    {t.homepage.pinFavorites}
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--ink-2)]">
                    {t.homepage.pinFavoritesDesc}
                  </p>
                </div>
              ) : (
                <div className="nb-card p-2.5 space-y-1">
                  {favoriteTools.slice(0, 4).map((tItem) =>
                    tItem ? (
                      <Link
                        key={tItem.slug}
                        href={lp(`/tools/${tItem.slug}/`)}
                        className="flex items-center gap-2.5 p-2 rounded-[10px] hover:bg-[var(--hover)] transition-colors"
                      >
                        <ToolIcon
                          slug={tItem.slug}
                          category={tItem.primaryCategory}
                          size="sm"
                        />
                        <span className="text-[13px] font-medium truncate">
                          {tItem.name}
                        </span>
                      </Link>
                    ) : null
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Popular Tools (02 · Top 16) */}
          <section className="space-y-4 below-fold-band">
            <div className="flex items-baseline justify-between border-b border-[var(--edge)] pb-3">
              <h2 className="headline-editorial text-[24px] sm:text-[28px]">
                {t.homepage.popularTools}
              </h2>
              <span className="text-[12px] font-mono text-[var(--ink-3)] tabular-nums">
                02 · {t.homepage.top16Label}
              </span>
            </div>
            <div className="nb-card grid grid-cols-1 md:grid-cols-2 overflow-hidden">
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
                    className="flex items-center gap-3.5 px-4 py-3 bg-[var(--surface)] hover:bg-[var(--surface-2)] dark:hover:bg-[var(--surface-3)] transition-colors border-b border-[var(--line-soft)]"
                  >
                    <span className="font-mono text-[12px] font-medium text-[var(--ink-3)] w-6 shrink-0 tabular-nums">
                      {num}
                    </span>
                    <ToolIcon
                      slug={tool.slug}
                      category={tool.primaryCategory}
                      size="md"
                    />
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium truncate text-[var(--ink)]">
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
            <h2 className="headline-editorial text-[20px] sm:text-[22px]">
              {t.homepage.commonTasks}
            </h2>
            <div className="flex flex-wrap gap-2">
              {commonTasks.map((tool) =>
                tool ? (
                  <Link
                    key={tool.slug}
                    href={lp(`/tools/${tool.slug}/`)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] hover:bg-[var(--surface-2)] text-[12.5px] font-medium transition-colors"
                  >
                    <ToolIcon
                      slug={tool.slug}
                      category={tool.primaryCategory}
                      size="xs"
                    />
                    <span>{tool.name}</span>
                  </Link>
                ) : null
              )}
            </div>
          </section>

          {/* Browse by Category (03) */}
          <section className="space-y-4 below-fold-band">
            <div className="flex items-baseline justify-between border-b border-[var(--edge)] pb-3">
              <h2 className="headline-editorial text-[24px] sm:text-[28px]">
                {t.homepage.browseByCategory}
              </h2>
              <span className="font-mono text-[12px] text-[var(--ink-3)] tabular-nums">
                03
              </span>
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
                    className="p-4 nb-card nb-card-hover flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <CategoryIcon category={cat.id} size="md" />
                      <span className="font-mono text-[12.5px] font-medium text-[var(--ink-3)] tabular-nums">
                        {formatNumberLocale(cat.count, locale)}
                      </span>
                    </div>
                    <div className="font-medium text-[14px] text-[var(--ink)]">
                      {catShort}
                    </div>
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
                      <div className="flex items-center gap-2 text-[12px] font-medium">
                        <span className="px-2.5 py-0.5 rounded-full border border-[var(--edge)] bg-[var(--surface-2)] text-[var(--primary)] font-mono tabular-nums">
                          {cat.num}
                        </span>
                        <span className="text-[var(--ink-3)]">{catShort}</span>
                      </div>
                      <h2 className="display-editorial text-[28px] sm:text-[34px] text-[var(--ink)]">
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
                        <div className="font-mono text-[20px] font-semibold leading-none text-[var(--ink)] tabular-nums">
                          {formatNumberLocale(cat.count, locale)}
                        </div>
                        <div className="text-[11px] text-[var(--ink-3)] mt-0.5">
                          {t.navigation.tools}
                        </div>
                      </div>
                      <span className="w-10 h-10 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] group-hover:text-[var(--accent-fg)] flex items-center justify-center transition-colors">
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
                          <div className="min-h-[148px] bg-[var(--surface-2)] border-b border-[var(--edge)] px-5 py-5 flex flex-col justify-between stripes">
                            <div className="flex items-center justify-between text-[11px] font-medium text-[var(--ink-3)] mb-3">
                              <span>{catShort}</span>
                              <span className="px-2.5 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--edge)] text-[var(--primary)] font-mono">
                                {t.homepage.featured}
                              </span>
                            </div>
                            <div className="flex items-center justify-center flex-1">
                              <FeaturedPreview slug={tool.slug} category={cat.id} />
                            </div>
                          </div>
                          <div className="p-4 space-y-2">
                            <div className="flex items-center gap-2.5">
                              <ToolIcon
                                slug={tool.slug}
                                category={cat.id}
                                size="sm"
                              />
                              <span className="font-semibold text-[15px] text-[var(--ink)]">
                                {tool.name}
                              </span>
                            </div>
                            <p className="text-[13px] text-[var(--ink-2)] line-clamp-2">
                              {tool.description}
                            </p>
                            <div className="pt-1 text-end text-[12.5px] font-medium text-[var(--primary)]">
                              {t.common.openAction} →
                            </div>
                          </div>
                        </Link>
                      ) : null
                    )}

                    <div className="nb-card flex flex-col justify-between overflow-hidden">
                      <div className="divide-y divide-[var(--line-soft)]">
                        {rest.map((tool) => (
                          <Link
                            key={tool.slug}
                            href={lp(`/tools/${tool.slug}/`)}
                            className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[var(--surface-2)] dark:hover:bg-[var(--surface-3)] transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <ToolIcon
                                slug={tool.slug}
                                category={cat.id}
                                size="sm"
                              />
                              <div className="min-w-0">
                                <div className="text-[13.5px] font-medium truncate text-[var(--ink)]">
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
                        className="px-4 py-3 text-[12.5px] font-medium text-[var(--primary)] bg-[var(--surface-2)] hover:underline border-t border-[var(--edge)]"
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

          {/* Local-First Privacy Showcase */}
          <section
            id="privacy-manifesto"
            data-cat="security"
            className="nb-card overflow-hidden grid grid-cols-1 lg:grid-cols-2 scroll-mt-24 below-fold-band"
          >
            <div className="bg-[var(--surface-2)] p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-e border-[var(--edge)]">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[12px] font-medium">
                  <span className="px-2.5 py-0.5 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] text-[var(--primary)] font-mono tabular-nums">
                    12
                  </span>
                  <span className="text-[var(--ink-2)]">{t.homepage.privacyTag}</span>
                </div>

                <h2 className="display-editorial text-[32px] sm:text-[40px] text-[var(--ink)]">
                  {t.homepage.privacyHeading1} {t.homepage.privacyHeading2}{" "}
                  <span className="text-[var(--primary)]">
                    {t.homepage.privacyHighlight}
                  </span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-[13px]">
                  <div className="flex items-start gap-2.5">
                    <ShieldOff className="w-4 h-4 mt-0.5 text-[var(--primary)] shrink-0" strokeWidth={1.75} />
                    <div>
                      <div className="font-semibold text-[var(--ink)]">{t.homepage.noUploads}</div>
                      <p className="text-[var(--ink-2)]">{t.homepage.noUploadsDesc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <UserX className="w-4 h-4 mt-0.5 text-[var(--primary)] shrink-0" strokeWidth={1.75} />
                    <div>
                      <div className="font-semibold text-[var(--ink)]">{t.homepage.noAccount}</div>
                      <p className="text-[var(--ink-2)]">{t.homepage.noAccountDesc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Lock className="w-4 h-4 mt-0.5 text-[var(--primary)] shrink-0" strokeWidth={1.75} />
                    <div>
                      <div className="font-semibold text-[var(--ink)]">{t.homepage.noCloudAi}</div>
                      <p className="text-[var(--ink-2)]">{t.homepage.noCloudAiDesc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <WifiOff className="w-4 h-4 mt-0.5 text-[var(--primary)] shrink-0" strokeWidth={1.75} />
                    <div>
                      <div className="font-semibold text-[var(--ink)]">{t.homepage.worksOffline}</div>
                      <p className="text-[var(--ink-2)]">{t.homepage.worksOfflineDesc}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href={lp("/privacy/")}
                  className="inline-flex items-center gap-2 h-10 px-5 btn-editorial-primary text-[13px]"
                >
                  <span>{t.homepage.howItWorks}</span>
                  <ArrowRight className="w-4 h-4 rtl-flip" />
                </Link>
              </div>
            </div>

            <div className="bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-[12px] font-medium text-[var(--ink-3)] mb-3 font-mono">
                  {t.categories.security_name} · 36
                </div>
                <div className="divide-y divide-[var(--line-soft)]">
                  {privacyTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={lp(`/tools/${tool.slug}/`)}
                      className="flex items-center justify-between gap-3 py-2.5 hover:bg-[var(--surface-2)] dark:hover:bg-[var(--surface-3)] px-2 -mx-2 rounded-[10px] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <ToolIcon slug={tool.slug} category="security" size="sm" />
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-medium truncate text-[var(--ink)]">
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
      </div>
    </AppShell>
  );
}
