"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Coffee,
  HardDrive,
  Lock,
  Search,
  ShieldCheck,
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
import { formatNumberLocale, formatTemplate, localizePath } from "@/lib/i18n";
import { formatBytes } from "@/lib/storage";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell, SOCIAL_LINKS } from "@/components/jellykit/AppShell";
import { CategoryIcon } from "@/components/jellykit/CategoryIcon";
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

export default function HomePage() {
  const { locale, t, favorites, recentFiles, recentTools, setSearchOpen } = useApp();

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

  return (
    <AppShell>
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-12">
        {/* Hero + Universal Dropzone (Zero Sponsors, No Hero Contact Button) */}
        <section className="relative grid grid-cols-1 xl:grid-cols-[0.95fr_1.05fr] gap-8 items-center">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--yellow)] px-3.5 py-1 text-[12px] font-extrabold text-[#171717] shadow-[var(--sh-sm)]">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t.homepage.heroEyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--mint)] px-3.5 py-1 text-[12px] font-bold text-[#171717] shadow-[var(--sh-sm)]">
                {t.common.freeToolsBadge}
              </span>
            </div>

            <h1 className="text-[42px] leading-[0.96] font-black tracking-[-0.04em] sm:text-[54px] text-[var(--ink)]">
              {t.homepage.heroTitle1}
              <br />
              {t.homepage.heroTitle2}
              <span className="block mt-2.5 text-[0.62em] font-extrabold tracking-[-0.03em] leading-[1.14]">
                {t.homepage.heroHighlight}{" "}
                <span className="inline-block px-2.5 py-0.5 rounded-[10px] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] text-[#141414] shadow-[var(--sh-sm)]">
                  {t.homepage.heroBrowser}
                </span>
              </span>
            </h1>

            <p className="text-[15.5px] text-[var(--ink-2)] max-w-[520px] leading-relaxed">
              <strong className="text-[var(--ink)] font-bold">
                {t.homepage.heroLead}
              </strong>{" "}
              {t.homepage.heroLeadDesc}
            </p>

            <p className="text-[14px] text-[var(--ink-3)] max-w-[520px] leading-relaxed">
              {t.homepage.heroSub}
            </p>

            {/* Search + Buy Me a Coffee CTAs (Contact removed from Hero) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="h-11 px-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-bold text-[13.5px] inline-flex items-center gap-2.5 shadow-[var(--sh)] press cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{t.homepage.searchCta}</span>
                <span className="flex items-center gap-1" dir="ltr">
                  <span className="kbd">Ctrl</span>
                  <span className="kbd">K</span>
                </span>
              </button>
              <a
                href={SOCIAL_LINKS.coffee}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-[var(--r)] bg-[var(--yellow)] text-[#141414] font-bold text-[13.5px] inline-flex items-center gap-2 tactile"
              >
                <Coffee className="w-4 h-4" />
                <span>{t.navigation.buyMeCoffee}</span>
              </a>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[24px] nb-dots opacity-60 -z-10"
            />
            <UniversalDropzone />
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
                className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--surface)] text-[12.5px] font-bold"
              >
                <CategoryIcon category={cat.id} size="xs" />
                <span>{catShort}</span>
              </Link>
            );
          })}
        </section>

        {/* Quick Actions */}
        <section className="space-y-3.5">
          <h2 className="headline text-[21px]">{t.homepage.quickActions}</h2>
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
                    size="lg"
                    className="transition-transform group-hover:rotate-[-6deg]"
                  />
                  <span className="text-[13.5px] font-black leading-tight line-clamp-2">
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
              <h2 className="headline text-[18px] flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {t.homepage.recentlyUsed}
              </h2>
              <Link
                href={lp("/recent/")}
                className="text-[12.5px] font-bold text-[var(--ink-2)] hover:underline"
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
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[12.5px] font-bold press"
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
              <h2 className="headline text-[20px]">{t.homepage.recentFiles}</h2>
              <Link
                href={lp("/recent/")}
                className="text-[12.5px] font-bold text-[var(--ink-2)] hover:underline"
              >
                {t.navigation.recent} →
              </Link>
            </div>

            {recentFiles.length === 0 ? (
              <div className="rounded-[var(--r-lg)] border-2 border-dashed border-[var(--edge-strong)] bg-[var(--surface)] stripes p-6 min-h-[180px] flex flex-col justify-center">
                <div className="font-extrabold text-[18px]">
                  {t.homepage.nothingHereYet}
                </div>
                <p className="mt-1 text-[14px] text-[var(--ink-2)] max-w-[440px]">
                  {t.homepage.recentFilesDesc}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recentFiles.slice(0, 4).map((f) => (
                  <Link
                    key={f.id}
                    href={lp(f.toolSlug ? `/tools/${f.toolSlug}/` : "/recent/")}
                    className="flex items-center gap-3 p-3.5 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] press"
                  >
                    {f.thumbnailDataUrl ? (
                      <img
                        src={f.thumbnailDataUrl}
                        alt={f.name}
                        className="w-11 h-11 rounded-[8px] object-cover border-2 border-[var(--edge-strong)]"
                      />
                    ) : (
                      <CategoryIcon category="files" size="md" />
                    )}
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-bold truncate">
                        <bdi>{f.name}</bdi>
                      </div>
                      <div className="text-[11.5px] text-[var(--ink-3)] font-medium">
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
              <h2 className="headline text-[20px]">{t.homepage.yourTools}</h2>
              <Link
                href={lp("/favorites/")}
                className="text-[12.5px] font-bold text-[var(--ink-2)] hover:underline"
              >
                {t.navigation.favorites} →
              </Link>
            </div>

            {favoriteTools.length === 0 ? (
              <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] p-5 min-h-[180px] flex flex-col justify-center">
                <div className="w-9 h-9 rounded-[8px] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] flex items-center justify-center mb-3">
                  <Star className="w-4 h-4 text-[#141414]" />
                </div>
                <div className="font-extrabold text-[16px]">
                  {t.homepage.pinFavorites}
                </div>
                <p className="mt-1 text-[13px] text-[var(--ink-2)]">
                  {t.homepage.pinFavoritesDesc}
                </p>
              </div>
            ) : (
              <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] p-3 space-y-1.5">
                {favoriteTools.slice(0, 4).map((tItem) =>
                  tItem ? (
                    <Link
                      key={tItem.slug}
                      href={lp(`/tools/${tItem.slug}/`)}
                      className="flex items-center gap-2.5 p-2 rounded-[var(--r-sm)] hover:bg-[var(--paper-2)]"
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
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="headline text-[22px]">{t.homepage.popularTools}</h2>
            <span className="text-[12.5px] font-semibold text-[var(--ink-3)]">
              {t.homepage.top16Label}
            </span>
          </div>
          <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh)] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 overflow-hidden">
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
                  className="flex items-center gap-3.5 px-4 py-3 bg-[var(--surface)] hover:bg-[var(--paper-2)] transition-colors border-b border-[var(--line-soft)]"
                >
                  <span className="font-mono text-[14px] font-black text-[var(--ink-3)] w-6 shrink-0 tabular-nums">
                    {num}
                  </span>
                  <CategoryIcon category={tool.primaryCategory} size="md" />
                  <div className="min-w-0">
                    <div className="text-[14px] font-black truncate">
                      {tool.name}
                    </div>
                    <div className="text-[12px] text-[var(--ink-3)] font-medium">
                      {catShort}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Common Tasks */}
        <section className="space-y-3">
          <h2 className="headline text-[20px]">{t.homepage.commonTasks}</h2>
          <div className="flex flex-wrap gap-2">
            {commonTasks.map((tool) =>
              tool ? (
                <Link
                  key={tool.slug}
                  href={lp(`/tools/${tool.slug}/`)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--yellow)] hover:text-[#141414] text-[12.5px] font-bold press"
                >
                  <CategoryIcon category={tool.primaryCategory} size="xs" />
                  <span>{tool.name}</span>
                </Link>
              ) : null
            )}
          </div>
        </section>

        {/* Browse by Category */}
        <section className="space-y-4">
          <h2 className="headline text-[22px]">{t.homepage.browseByCategory}</h2>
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
                  className="p-4 rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--cat-tint)] hover:bg-[var(--cat-soft)] press flex flex-col justify-between gap-5"
                >
                  <div className="flex items-center justify-between">
                    <CategoryIcon category={cat.id} size="md" />
                    <span className="font-mono text-[13px] font-black text-[var(--ink)] tabular-nums">
                      {formatNumberLocale(cat.count, locale)}
                    </span>
                  </div>
                  <div className="font-black text-[14px]">{catShort}</div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Category Showcase Bands */}
        <div className="space-y-12 pt-2">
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
                className="space-y-5 pt-8 border-t-2 border-[var(--edge)]"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[12px] font-bold">
                      <span className="px-2 py-0.5 rounded-[6px] border-2 border-[var(--edge-strong)] bg-[var(--cat)] text-[#141414] font-mono">
                        {cat.num}
                      </span>
                      <span className="text-[var(--ink-2)]">{catShort}</span>
                    </div>
                    <h2 className="display text-[28px] sm:text-[34px]">
                      {catName}
                    </h2>
                    <p className="text-[14px] text-[var(--ink-2)] font-medium">
                      {catDesc}
                    </p>
                  </div>

                  <Link
                    href={lp(`/${cat.id}/`)}
                    className="inline-flex items-center gap-3 group"
                  >
                    <div className="text-end">
                      <div className="font-mono text-[22px] font-black leading-none tabular-nums">
                        {formatNumberLocale(cat.count, locale)}
                      </div>
                      <div className="text-[11px] font-semibold text-[var(--ink-3)]">
                        {t.navigation.tools}
                      </div>
                    </div>
                    <span className="w-10 h-10 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] group-hover:bg-[var(--cat)] group-hover:text-[#141414] flex items-center justify-center transition-colors">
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
                        className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between press"
                      >
                        <div className="min-h-[150px] bg-[var(--cat-soft)] border-b-2 border-[var(--edge)] px-6 py-6 flex flex-col justify-between stripes">
                          <div className="flex items-center justify-between text-[11px] font-bold text-[#141414] mb-3">
                            <span>{catShort}</span>
                            <span className="px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--edge-strong)] text-[var(--ink)]">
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
                            <span className="font-black text-[16px]">
                              {tool.name}
                            </span>
                          </div>
                          <p className="text-[13px] text-[var(--ink-2)] line-clamp-2">
                            {tool.description}
                          </p>
                          <div className="pt-1 text-end text-[12.5px] font-bold text-[var(--ink)]">
                            {t.common.openAction} →
                          </div>
                        </div>
                      </Link>
                    ) : null
                  )}

                  <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] divide-y divide-[var(--line-soft)] flex flex-col justify-between overflow-hidden">
                    <div className="divide-y divide-[var(--line-soft)]">
                      {rest.map((tool) => (
                        <Link
                          key={tool.slug}
                          href={lp(`/tools/${tool.slug}/`)}
                          className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[var(--paper-2)] transition-colors"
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
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--ink)] shrink-0 rtl-flip" />
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={lp(`/${cat.id}/`)}
                      className="px-4 py-3 text-[12.5px] font-extrabold text-[var(--ink)] bg-[var(--paper-2)] hover:bg-[var(--cat-tint)] border-t-2 border-[var(--edge)]"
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

        {/* Privacy Highlight Block */}
        <section
          data-cat="security"
          className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] shadow-[var(--sh)] overflow-hidden grid grid-cols-1 lg:grid-cols-2"
        >
          <div className="bg-[var(--mint)] text-[#141414] p-6 sm:p-8 flex flex-col justify-between gap-6 border-b-2 lg:border-b-0 lg:border-e-2 border-[var(--edge-strong)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-bold">
                <span className="px-2 py-0.5 rounded-[6px] border-2 border-[#141414] bg-[var(--yellow)] text-[#141414] font-mono">
                  12
                </span>
                <span>{t.homepage.privacyTag}</span>
              </div>

              <h2 className="display text-[32px] sm:text-[42px] leading-[1.02]">
                {t.homepage.privacyHeading1}
                <br />
                {t.homepage.privacyHeading2}{" "}
                <span className="inline-block px-2.5 py-0.5 rounded-[10px] border-2 border-[#141414] bg-[var(--yellow)]">
                  {t.homepage.privacyHighlight}
                </span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-[13px]">
                <div className="flex items-start gap-2.5">
                  <ShieldOff className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-extrabold">{t.homepage.noUploads}</div>
                    <p className="text-[#2a2723]">{t.homepage.noUploadsDesc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <UserX className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-extrabold">{t.homepage.noAccount}</div>
                    <p className="text-[#2a2723]">{t.homepage.noAccountDesc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-extrabold">{t.homepage.noCloudAi}</div>
                    <p className="text-[#2a2723]">{t.homepage.noCloudAiDesc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <WifiOff className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-extrabold">{t.homepage.worksOffline}</div>
                    <p className="text-[#2a2723]">{t.homepage.worksOfflineDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Link
                href={lp("/privacy/")}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-[var(--r)] bg-[var(--surface)] text-[#141414] font-bold text-[13px] tactile"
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
                    className="flex items-center justify-between gap-3 py-2.5 hover:bg-[var(--paper-2)] px-2 -mx-2 rounded-[var(--r-sm)] transition-colors"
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
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--ink)] shrink-0 rtl-flip" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-2 border-t-2 border-[var(--edge)] flex items-center justify-between text-[12px] text-[var(--ink-2)] font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5" />
                {t.homepage.indexedDbStorage}
              </span>
              <Link href={lp("/security/")} className="font-bold hover:underline">
                {t.homepage.allSecurityTools} →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
