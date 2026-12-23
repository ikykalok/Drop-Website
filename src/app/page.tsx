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

const HERO_ARC_CATEGORIES: CategoryId[] = [
  "images",
  "pdf",
  "data",
  "developer",
  "text",
  "files",
  "security",
  "media",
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
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-20">
        {/* Centered Notype Editorial Hero + Drafting Frame + Universal Dropzone */}
        <section className="space-y-10">
          <div className="max-w-[780px] mx-auto text-center space-y-6">
            {/* Spaced Eyebrow */}
            <div className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[var(--ink-3)]">
              {t.homepage.heroEyebrow} · {t.common.freeToolsBadge}
            </div>

            {/* Monumental Drafting-Framed Wordmark */}
            <div className="relative inline-block px-6 sm:px-12 py-3">
              {/* Thin architectural drafting guides & corner nodes */}
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-0 border border-[var(--line-mid)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-1 -start-1 w-2 h-2 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-1 -end-1 w-2 h-2 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-1 -start-1 w-2 h-2 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-1 -end-1 w-2 h-2 rounded-full border border-[var(--tertiary)] bg-[var(--paper)]"
              />

              <div className="display text-[58px] sm:text-[80px] leading-[1.05] text-[var(--primary)] tracking-tight select-none">
                {t.common.brand}
              </div>
            </div>

            {/* Theatrical Special Elite Split-Color Headline */}
            <h1 className="headline-editorial text-[32px] sm:text-[48px] leading-[1.24] text-[var(--ink)]">
              {t.homepage.heroTitle1} {t.homepage.heroTitle2}{" "}
              <span className="text-[var(--primary)]">
                {t.homepage.heroHighlight} {t.homepage.heroBrowser}
              </span>
            </h1>

            <p className="text-[15.5px] sm:text-[17px] text-[var(--ink-2)] max-w-[600px] mx-auto leading-relaxed">
              <strong className="text-[var(--ink)] font-bold">
                {t.homepage.heroLead}
              </strong>{" "}
              {t.homepage.heroLeadDesc}
            </p>

            {/* Editorial Pill CTAs (No Contact button in Hero) */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="h-11 px-6 rounded-full btn-editorial-primary text-[14px] inline-flex items-center gap-2.5 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{t.homepage.searchCta}</span>
                <span className="hidden sm:inline-flex items-center gap-1 opacity-75" dir="ltr">
                  <span className="px-1.5 py-0.5 rounded bg-white/15 text-[10.5px] font-mono">
                    Ctrl
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-white/15 text-[10.5px] font-mono">
                    K
                  </span>
                </span>
              </button>

              <a
                href={SOCIAL_LINKS.coffee}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-full btn-editorial-secondary text-[14px] inline-flex items-center gap-2"
              >
                <Coffee className="w-4 h-4 text-[var(--primary)]" />
                <span>{t.navigation.buyMeCoffee}</span>
              </a>

              <Link
                href={lp("/privacy/")}
                className="px-3 py-2 btn-editorial-tertiary text-[14px]"
              >
                {t.homepage.howItWorks}
              </Link>
            </div>

            <p className="text-[12.5px] text-[var(--ink-3)] max-w-[540px] mx-auto">
              {t.homepage.heroSub}
            </p>
          </div>

          {/* Universal Drop Stage (Venom Choose File preserved intact inside) */}
          <div className="max-w-[780px] mx-auto relative">
            <UniversalDropzone />
          </div>

          {/* Playful Retro-Digital Handcrafted Icon Arc (Inspired by Notype Screenshot) */}
          <div className="max-w-[780px] mx-auto pt-2">
            <div className="rounded-[48px] border border-[var(--edge)] bg-[var(--paper-2)]/75 px-4 sm:px-8 py-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {HERO_ARC_CATEGORIES.map((catId, idx) => {
                const cat = CATEGORIES.find((c) => c.id === catId);
                if (!cat) return null;
                const catShort =
                  (t.categories as Record<string, string>)[`${cat.id}_short`] ??
                  cat.shortName;
                const tilts = [
                  "-rotate-6",
                  "-rotate-3",
                  "rotate-2",
                  "-rotate-2",
                  "rotate-3",
                  "-rotate-3",
                  "rotate-6",
                  "-rotate-2",
                ];
                return (
                  <Link
                    key={cat.id}
                    href={lp(`/${cat.id}/`)}
                    title={catShort}
                    className="group flex flex-col items-center gap-1.5"
                  >
                    <CategoryIcon
                      category={cat.id}
                      size="lg"
                      variant={idx % 2 === 0 ? "solid" : "stamp"}
                      className={`${tilts[idx % tilts.length]} transition-transform duration-200 group-hover:rotate-0 group-hover:-translate-y-0.5`}
                    />
                    <span className="text-[11px] font-semibold text-[var(--ink-3)] group-hover:text-[var(--primary)]">
                      {catShort}
                    </span>
                  </Link>
                );
              })}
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
        <section className="space-y-4">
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
        <section className="space-y-3">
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
        <section className="space-y-4">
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
                className="space-y-5 pt-8 border-t border-[var(--edge)]"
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

        {/* Privacy Editorial Manifesto Block */}
        <section
          data-cat="security"
          className="nb-card overflow-hidden grid grid-cols-1 lg:grid-cols-2"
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
