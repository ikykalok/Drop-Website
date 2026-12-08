"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Coffee,
  HardDrive,
  Lock,
  Mail,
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
  const { strings, favorites, recentFiles, recentTools, setSearchOpen } = useApp();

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
        {/* Hero + Universal Dropzone (Zero Sponsors) */}
        <section className="grid grid-cols-1 xl:grid-cols-[0.95fr_1.05fr] gap-8 items-center">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--yellow)] px-3 py-1 text-[12px] font-extrabold text-[#141414] shadow-[var(--sh-sm)]">
                <ShieldCheck className="w-3.5 h-3.5" />
                DROP · 100% Browser-Local
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--mint)] px-3 py-1 text-[12px] font-bold text-[#141414]">
                548 Free Tools
              </span>
            </div>

            <h1 className="text-[42px] leading-[0.95] font-black tracking-[-0.04em] sm:text-[54px] text-[var(--ink)]">
              Everything
              <br />
              you need.
              <span className="block mt-2.5 text-[0.62em] font-extrabold tracking-[-0.03em] leading-[1.12]">
                Right in your{" "}
                <span className="inline-block px-2.5 py-0.5 rounded-[10px] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] text-[#141414] shadow-[var(--sh-sm)]">
                  browser.
                </span>
              </span>
            </h1>

            <p className="text-[15.5px] text-[var(--ink-2)] max-w-[520px] leading-relaxed">
              <strong className="text-[var(--ink)] font-bold">
                Images. PDFs. Data. Code. Audio. Video. Files.
              </strong>{" "}
              All processed directly inside your browser — your files never leave this device.
            </p>

            <p className="text-[14px] text-[var(--ink-3)] max-w-[520px] leading-relaxed">
              Edit photos, compress images, merge and sign PDFs, clean CSV &amp; JSON, format code, and convert media. No sign-up, no install, no server uploads.
            </p>

            {/* Clean Search Trigger + CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="h-11 px-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-bold text-[13.5px] inline-flex items-center gap-2.5 shadow-[var(--sh-sm)] cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search 548 tools…</span>
                <span className="kbd">Ctrl</span>
                <span className="kbd">K</span>
              </button>
              <a
                href={SOCIAL_LINKS.coffee}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-[var(--r)] bg-[var(--yellow)] text-[#141414] font-bold text-[13.5px] inline-flex items-center gap-2 tactile"
              >
                <Coffee className="w-4 h-4" />
                <span>{strings.buyMeCoffee}</span>
              </a>
              <Link
                href="/contact/"
                className="h-11 px-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-bold text-[13.5px] inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>{strings.contact}</span>
              </Link>
            </div>
          </div>

          <div>
            <UniversalDropzone />
          </div>
        </section>

        {/* Mobile Category Strip */}
        <section className="lg:hidden -mx-4 px-4 overflow-x-auto flex items-center gap-2 pb-1">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/${cat.id}/`}
              className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--surface)] text-[12.5px] font-bold"
            >
              <CategoryIcon category={cat.id} size="xs" />
              <span>{cat.shortName}</span>
            </Link>
          ))}
        </section>

        {/* Quick Actions */}
        <section className="space-y-3.5">
          <h2 className="headline text-[21px]">{strings.quickActions}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
            {quickTools.map((tool) =>
              tool ? (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}/`}
                  className="group flex items-center gap-3 p-3 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] press"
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
                Recently used
              </h2>
              <Link
                href="/recent/"
                className="text-[12.5px] font-bold text-[var(--ink-2)] hover:underline"
              >
                All →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentToolItems.map((tool) =>
                tool ? (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}/`}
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
              <h2 className="headline text-[20px]">{strings.recentFiles}</h2>
              <Link
                href="/recent/"
                className="text-[12.5px] font-bold text-[var(--ink-2)] hover:underline"
              >
                All →
              </Link>
            </div>

            {recentFiles.length === 0 ? (
              <div className="rounded-[var(--r-lg)] border-2 border-dashed border-[var(--edge-strong)] bg-[var(--surface)] stripes p-6 min-h-[180px] flex flex-col justify-center">
                <div className="font-extrabold text-[18px]">Nothing here yet</div>
                <p className="mt-1 text-[14px] text-[var(--ink-2)] max-w-[440px]">
                  Files you open show up here so you can pick up where you left off. Only names and thumbnails are kept, in this browser.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recentFiles.slice(0, 4).map((f) => (
                  <Link
                    key={f.id}
                    href={f.toolSlug ? `/tools/${f.toolSlug}/` : "/recent/"}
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
                        {f.name}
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
              <h2 className="headline text-[20px]">{strings.yourTools}</h2>
              <Link
                href="/favorites/"
                className="text-[12.5px] font-bold text-[var(--ink-2)] hover:underline"
              >
                All →
              </Link>
            </div>

            {favoriteTools.length === 0 ? (
              <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] p-5 min-h-[180px] flex flex-col justify-center">
                <div className="w-9 h-9 rounded-[8px] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] flex items-center justify-center mb-3">
                  <Star className="w-4 h-4 text-[#141414]" />
                </div>
                <div className="font-extrabold text-[16px]">Pin your favorites</div>
                <p className="mt-1 text-[13px] text-[var(--ink-2)]">
                  Tap the star on any tool to keep it here. Favorites are stored in this browser.
                </p>
              </div>
            ) : (
              <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] p-3 space-y-1.5">
                {favoriteTools.slice(0, 4).map((t) =>
                  t ? (
                    <Link
                      key={t.slug}
                      href={`/tools/${t.slug}/`}
                      className="flex items-center gap-2.5 p-2 rounded-[var(--r-sm)] hover:bg-[var(--paper-2)]"
                    >
                      <CategoryIcon category={t.primaryCategory} size="sm" />
                      <span className="text-[13px] font-bold truncate">
                        {t.name}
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
            <h2 className="headline text-[22px]">Popular tools</h2>
            <span className="text-[12.5px] font-semibold text-[var(--ink-3)]">
              Top 16 in DROP
            </span>
          </div>
          <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh)] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 overflow-hidden">
            {mostUsedTools.map((tool, i) => {
              if (!tool) return null;
              const num = String(i + 1).padStart(2, "0");
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}/`}
                  className="flex items-center gap-3.5 px-4 py-3 bg-[var(--surface)] hover:bg-[var(--paper-2)] transition-colors border-b border-[var(--line-soft)]"
                >
                  <span className="font-mono text-[14px] font-black text-[var(--ink-3)] w-6 shrink-0">
                    {num}
                  </span>
                  <CategoryIcon category={tool.primaryCategory} size="md" />
                  <div className="min-w-0">
                    <div className="text-[14px] font-black truncate">
                      {tool.name}
                    </div>
                    <div className="text-[12px] text-[var(--ink-3)] font-medium capitalize">
                      {tool.primaryCategory}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Common Tasks */}
        <section className="space-y-3">
          <h2 className="headline text-[20px]">Common tasks</h2>
          <div className="flex flex-wrap gap-2">
            {commonTasks.map((tool) =>
              tool ? (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}/`}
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
          <h2 className="headline text-[22px]">Browse by category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {showcaseCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.id}/`}
                data-cat={cat.id}
                className="p-4 rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--cat-tint)] hover:bg-[var(--cat-soft)] press flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between">
                  <CategoryIcon category={cat.id} size="md" />
                  <span className="font-mono text-[13px] font-black text-[var(--ink)]">
                    {cat.count}
                  </span>
                </div>
                <div className="font-black text-[14px]">{cat.shortName}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Category Showcase Bands */}
        <div className="space-y-12 pt-2">
          {showcaseCategories.map((cat) => {
            const catTools = getToolsByCategory(cat.id);
            const featured = cat.featured
              .slice(0, 2)
              .map(getToolBySlug)
              .filter(Boolean);
            const rest = catTools
              .filter((t) => !cat.featured.slice(0, 2).includes(t.slug))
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
                      <span className="text-[var(--ink-2)]">{cat.shortName}</span>
                    </div>
                    <h2 className="display text-[28px] sm:text-[34px]">
                      {cat.name}
                    </h2>
                    <p className="text-[14px] text-[var(--ink-2)] font-medium">
                      {cat.description}
                    </p>
                  </div>

                  <Link
                    href={`/${cat.id}/`}
                    className="inline-flex items-center gap-3 group"
                  >
                    <div className="text-right">
                      <div className="font-mono text-[22px] font-black leading-none">
                        {cat.count}
                      </div>
                      <div className="text-[11px] font-semibold text-[var(--ink-3)]">
                        tools
                      </div>
                    </div>
                    <span className="w-10 h-10 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] group-hover:bg-[var(--cat)] group-hover:text-[#141414] flex items-center justify-center transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {featured.map((tool) =>
                    tool ? (
                      <Link
                        key={tool.slug}
                        href={`/tools/${tool.slug}/`}
                        className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between press"
                      >
                        <div className="min-h-[150px] bg-[var(--cat-soft)] border-b-2 border-[var(--edge)] px-6 py-6 flex flex-col justify-between stripes">
                          <div className="flex items-center justify-between text-[11px] font-bold text-[#141414] mb-3">
                            <span>{cat.shortName}</span>
                            <span className="px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--edge-strong)] text-[var(--ink)]">
                              Featured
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
                          <div className="pt-1 text-right text-[12.5px] font-bold text-[var(--ink)]">
                            Open →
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
                          href={`/tools/${tool.slug}/`}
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
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--ink)] shrink-0" />
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/${cat.id}/`}
                      className="px-4 py-3 text-[12.5px] font-extrabold text-[var(--ink)] bg-[var(--paper-2)] hover:bg-[var(--cat-tint)] border-t-2 border-[var(--edge)]"
                    >
                      All {cat.count} {cat.shortName} tools →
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
          <div className="bg-[var(--mint)] text-[#141414] p-6 sm:p-8 flex flex-col justify-between gap-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[var(--edge-strong)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-bold">
                <span className="px-2 py-0.5 rounded-[6px] border-2 border-[#141414] bg-[var(--yellow)] text-[#141414] font-mono">
                  12
                </span>
                <span>Privacy-first architecture</span>
              </div>

              <h2 className="display text-[32px] sm:text-[42px] leading-[0.98]">
                {strings.privacyHeading1}
                <br />
                {strings.privacyHeading2}{" "}
                <span className="inline-block px-2.5 py-0.5 rounded-[10px] border-2 border-[#141414] bg-[var(--yellow)]">
                  {strings.privacyHighlight}
                </span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-[13px]">
                <div className="flex items-start gap-2.5">
                  <ShieldOff className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-extrabold">No uploads</div>
                    <p className="text-[#2a2723]">
                      Files are read by this tab and processed with browser APIs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <UserX className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-extrabold">No account</div>
                    <p className="text-[#2a2723]">
                      Nothing to sign in to. No tracking of your files.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-extrabold">No cloud AI</div>
                    <p className="text-[#2a2723]">
                      No external processing services, ever.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <WifiOff className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-extrabold">Works offline</div>
                    <p className="text-[#2a2723]">
                      Once loaded, the tools keep working without a connection.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Link
                href="/privacy/"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-[var(--r)] bg-[var(--surface)] text-[#141414] font-bold text-[13px] tactile"
              >
                <span>{strings.howItWorks}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-wider text-[var(--ink-3)] mb-3">
                Security &amp; Privacy tools · 36
              </div>
              <div className="divide-y divide-[var(--line-soft)]">
                {privacyTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}/`}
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
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--ink)] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-2 border-t-2 border-[var(--edge)] flex items-center justify-between text-[12px] text-[var(--ink-2)] font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5" />
                IndexedDB local storage
              </span>
              <Link href="/security/" className="font-bold hover:underline">
                All 36 security tools →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
