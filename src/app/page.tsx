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
  ShieldOff,
  Star,
  UserX,
  Users,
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
import { AppShell } from "@/components/jellykit/AppShell";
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

const SPONSORS = [
  { name: "Doomers AI", desc: "Launch virality for AI companies", badge: null },
  { name: "EPTA", desc: "Launch videos & virality for high-growth startups", badge: null },
  { name: "MoJoz GummiShooter", desc: "Edible candy shot glasses", badge: null },
  { name: "CodeCrafters", desc: "Build your own Claude Code, Inference Engine, Firewall", badge: null },
  { name: "Epic Desk", desc: "Artist-designed deskmats & playmats (B2G1 for Holidays)", badge: null },
  { name: "The Assembly", desc: "The fastest growing finance community", badge: null },
  { name: "Clave", desc: "Build your profile in minutes and get introduced to startup founders, without applying jobs.", badge: null },
  { name: "Aspen", desc: "Make money from the news", badge: "+$5 free" },
  { name: "Slipscore", desc: "Sports research in seconds", badge: null },
  { name: "Switch AI", desc: "Multi-agent AI workspace.", badge: "Open source", github: true },
  { name: "Context.dev", desc: "Unblockable Web Scraping API", badge: null },
];

export default function HomePage() {
  const { strings, favorites, recentFiles, recentTools } = useApp();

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
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-12">
        {/* Hero + Sponsor Grid */}
        <section className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
          <div className="space-y-5">
            <h1 className="text-[42px] leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-[56px] text-[var(--ink)]">
              <span className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.55em] font-bold tracking-[-0.03em]">
                <span>Jellykit.</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] bg-[var(--yellow)] px-2.5 py-1 text-[12px] leading-none font-bold tracking-normal text-[#111] shadow-[var(--sh-sm)]">
                  <Users className="w-3.5 h-3.5" />
                  The original · 4M+ users
                </span>
              </span>
              {strings.heroTitle1}
              <br />
              {strings.heroTitle2}
              <span className="block mt-2 text-[0.62em] font-bold tracking-[-0.03em] leading-[1.1]">
                {strings.heroHighlight}{" "}
                <span className="inline-block px-2 py-0.5 rounded-[0.18em] bg-[var(--yellow)] text-[#111]">
                  browser.
                </span>
              </span>
            </h1>

            <p className="text-[15px] text-[var(--ink-2)] max-w-[540px] leading-relaxed">
              <strong className="text-[var(--ink)] font-semibold">
                {strings.heroLead}
              </strong>
            </p>
            <p className="text-[14px] text-[var(--ink-3)] max-w-[540px] leading-relaxed">
              {strings.heroSub}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://buymeacoffee.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-[var(--r)] bg-[var(--yellow)] text-[#161513] font-semibold text-[13.5px] inline-flex items-center gap-2 tactile"
              >
                <Coffee className="w-4 h-4" />
                <span>{strings.buyMeCoffee}</span>
              </a>
              <Link
                href="/contact/"
                className="h-10 px-4 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[var(--ink)] font-semibold text-[13.5px] inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-[var(--ink-3)]" />
                <span>{strings.contact}</span>
              </Link>
            </div>

            <div className="pt-2">
              <UniversalDropzone />
            </div>
          </div>

          {/* Right Sponsor Grid */}
          <div className="rounded-[var(--r-lg)] border border-[var(--edge-strong)] bg-[var(--surface)] overflow-hidden">
            <a
              href="https://jellykit.site"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--edge)] hover:bg-[var(--hover)] transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0 text-[13px]">
                <span className="w-6 h-6 rounded-[6px] bg-[#161513] border border-[var(--edge-strong)] flex items-center justify-center text-[11px] font-bold text-[var(--coral)]">
                  H
                </span>
                <span className="font-bold text-[var(--ink)] truncate">
                  Powered by HydraDB
                </span>
                <span className="text-[var(--ink-3)] truncate hidden sm:inline">
                  · Database for agentic developers
                </span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-3)] shrink-0" />
            </a>

            <div className="px-4 py-2 border-b border-[var(--edge)] text-[11px] font-medium text-[var(--ink-3)]">
              Sponsored by
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-px bg-[var(--edge)]">
              {SPONSORS.map((s) => (
                <div
                  key={s.name}
                  className="bg-[var(--surface)] p-3.5 flex flex-col justify-between gap-2 hover:bg-[var(--hover)] transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-[13px] text-[var(--ink)]">
                          {s.name}
                        </span>
                        {s.badge && (
                          <span
                            className={
                              s.badge.startsWith("+")
                                ? "px-1.5 py-0.5 rounded text-[10px] font-bold bg-[var(--acid)] text-[#161513]"
                                : "px-1.5 py-0.5 rounded text-[10px] font-medium border border-[var(--edge-strong)] text-[var(--ink-2)]"
                            }
                          >
                            {s.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11.5px] text-[var(--ink-3)] line-clamp-2 leading-snug">
                        {s.desc}
                      </p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-4)] shrink-0 mt-0.5" />
                  </div>
                  {s.github && (
                    <span className="inline-flex items-center justify-center gap-1.5 py-1 px-2 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[11px] font-medium text-[var(--ink-2)]">
                      <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.1-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
                      </svg>
                      Star on GitHub ☆
                    </span>
                  )}
                </div>
              ))}

              <Link
                href="/contact/"
                className="bg-[var(--cat-tint)] p-3.5 flex items-center justify-between gap-2 hover:opacity-95 transition-opacity"
                data-cat="utilities"
              >
                <div>
                  <div className="font-semibold text-[13px] text-[var(--ink)]">
                    Want one of these slots?
                  </div>
                  <div className="text-[11.5px] text-[var(--ink-2)]">
                    DM me on X →
                  </div>
                </div>
                <Mail className="w-4 h-4 text-[var(--ink-2)] shrink-0" />
              </Link>
            </div>
          </div>
        </section>

        {/* Mobile Category Strip */}
        <section className="lg:hidden -mx-4 px-4 overflow-x-auto flex items-center gap-2 pb-1">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/${cat.id}/`}
              className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] text-[12.5px] font-medium"
            >
              <CategoryIcon category={cat.id} size="xs" />
              <span>{cat.shortName}</span>
            </Link>
          ))}
        </section>

        {/* Quick Actions */}
        <section className="space-y-3">
          <h2 className="headline text-[20px]">{strings.quickActions}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2.5">
            {quickTools.map((tool) =>
              tool ? (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}/`}
                  className="group flex items-center gap-3 p-2.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] hover:bg-[var(--hover)] press"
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

        {/* Recently Used Bar (if any) */}
        {recentToolItems.length > 0 && (
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="headline text-[16px] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[var(--ink-3)]" />
                Recently used
              </h2>
              <Link
                href="/recent/"
                className="text-[12.5px] text-[var(--ink-3)] hover:text-[var(--ink)]"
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
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12.5px] font-medium"
                  >
                    <CategoryIcon category={tool.primaryCategory} size="xs" />
                    <span>{tool.name}</span>
                  </Link>
                ) : null
              )}
            </div>
          </section>
        )}

        {/* Recent Files + Your Tools */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.85fr] gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="headline text-[18px]">{strings.recentFiles}</h2>
              <Link
                href="/recent/"
                className="text-[12.5px] text-[var(--ink-3)] hover:text-[var(--ink)]"
              >
                All →
              </Link>
            </div>

            {recentFiles.length === 0 ? (
              <div className="rounded-[var(--r-lg)] border border-dashed border-[var(--edge-strong)] bg-[var(--surface)] stripes p-6 min-h-[180px] flex flex-col justify-center">
                <div className="font-bold text-[18px]">Nothing here yet</div>
                <p className="mt-1 text-[14px] text-[var(--ink-3)] max-w-[440px]">
                  Files you open show up here so you can pick up where you left off. Only names and thumbnails are kept, in this browser.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {recentFiles.slice(0, 4).map((f) => (
                  <Link
                    key={f.id}
                    href={f.toolSlug ? `/tools/${f.toolSlug}/` : "/recent/"}
                    className="flex items-center gap-3 p-3 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] hover:bg-[var(--hover)]"
                  >
                    {f.thumbnailDataUrl ? (
                      <img
                        src={f.thumbnailDataUrl}
                        alt={f.name}
                        className="w-10 h-10 rounded-[6px] object-cover border border-[var(--edge)]"
                      />
                    ) : (
                      <CategoryIcon category="files" size="md" />
                    )}
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold truncate">
                        {f.name}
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
              <h2 className="headline text-[18px]">{strings.yourTools}</h2>
              <Link
                href="/favorites/"
                className="text-[12.5px] text-[var(--ink-3)] hover:text-[var(--ink)]"
              >
                All →
              </Link>
            </div>

            {favoriteTools.length === 0 ? (
              <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-5 min-h-[150px] flex flex-col justify-center">
                <Star className="w-4 h-4 text-[var(--ink-3)] mb-2" />
                <div className="font-semibold text-[14px]">Pin your favorites</div>
                <p className="mt-1 text-[12.5px] text-[var(--ink-3)]">
                  Tap the star on any tool to keep it here. Favorites are stored in this browser.
                </p>
              </div>
            ) : (
              <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-3 space-y-1.5">
                {favoriteTools.slice(0, 4).map((t) =>
                  t ? (
                    <Link
                      key={t.slug}
                      href={`/tools/${t.slug}/`}
                      className="flex items-center gap-2.5 p-2 rounded-[var(--r-sm)] hover:bg-[var(--hover)]"
                    >
                      <CategoryIcon category={t.primaryCategory} size="sm" />
                      <span className="text-[13px] font-medium truncate">
                        {t.name}
                      </span>
                    </Link>
                  ) : null
                )}
              </div>
            )}
          </div>
        </section>

        {/* Most Used (16) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="headline text-[20px]">{strings.mostUsed}</h2>
            <span className="text-[12.5px] text-[var(--ink-3)]">
              Top 16 in this browser
            </span>
          </div>
          <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px overflow-hidden">
            {mostUsedTools.map((tool, i) => {
              if (!tool) return null;
              const num = String(i + 1).padStart(2, "0");
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}/`}
                  className="flex items-center gap-3.5 px-4 py-3 bg-[var(--surface)] hover:bg-[var(--hover)] transition-colors border-b border-[var(--line-soft)]"
                >
                  <span className="font-mono text-[12px] text-[var(--ink-4)] w-5 shrink-0">
                    {num}
                  </span>
                  <CategoryIcon category={tool.primaryCategory} size="md" />
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold truncate">
                      {tool.name}
                    </div>
                    <div className="text-[11.5px] text-[var(--ink-3)] capitalize">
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
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12.5px] font-semibold press"
                >
                  <CategoryIcon category={tool.primaryCategory} size="xs" />
                  <span>{tool.name}</span>
                </Link>
              ) : null
            )}
          </div>
        </section>

        {/* Browse 548 Tools */}
        <section className="space-y-4">
          <h2 className="headline text-[20px]">{strings.browseTools}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {showcaseCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.id}/`}
                className="p-3.5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] hover:bg-[var(--hover)] press flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <CategoryIcon category={cat.id} size="md" />
                  <span className="font-mono text-[13px] font-semibold text-[var(--ink-3)]">
                    {cat.count}
                  </span>
                </div>
                <div className="font-semibold text-[13.5px]">{cat.shortName}</div>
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
                className="space-y-4 pt-6 border-t border-[var(--edge)]"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--ink-2)]">
                      <span className="px-1.5 py-0.5 rounded bg-[var(--cat)] text-[#161513] font-mono text-[11px]">
                        {cat.num}
                      </span>
                      <span>{cat.shortName}</span>
                    </div>
                    <h2 className="display text-[28px] sm:text-[34px]">
                      {cat.name}
                    </h2>
                    <p className="text-[13.5px] text-[var(--ink-3)]">
                      {cat.description}
                    </p>
                  </div>

                  <Link
                    href={`/${cat.id}/`}
                    className="inline-flex items-center gap-3 group"
                  >
                    <div className="text-right">
                      <div className="font-mono text-[22px] font-bold leading-none">
                        {cat.count}
                      </div>
                      <div className="text-[11px] text-[var(--ink-3)]">tools</div>
                    </div>
                    <span className="w-9 h-9 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] group-hover:bg-[var(--hover)] flex items-center justify-center">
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
                        className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] overflow-hidden flex flex-col justify-between press"
                      >
                        <div className="min-h-[150px] bg-[var(--cat-soft)] border-b border-[var(--edge)] px-6 py-6 flex flex-col justify-between stripes">
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--ink-2)] mb-3">
                            <span>{cat.shortName}</span>
                            <span>Featured</span>
                          </div>
                          <div className="flex items-center justify-center flex-1">
                            <FeaturedPreview slug={tool.slug} category={cat.id} />
                          </div>
                        </div>
                        <div className="p-4 space-y-2">
                          <div className="flex items-center gap-2.5">
                            <CategoryIcon category={cat.id} size="sm" />
                            <span className="font-bold text-[15px]">
                              {tool.name}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[var(--ink-3)] line-clamp-2">
                            {tool.description}
                          </p>
                          <div className="pt-1 text-right text-[12px] font-semibold text-[var(--ink-2)]">
                            Open →
                          </div>
                        </div>
                      </Link>
                    ) : null
                  )}

                  <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] divide-y divide-[var(--line-soft)] flex flex-col justify-between">
                    <div className="divide-y divide-[var(--line-soft)]">
                      {rest.map((tool) => (
                        <Link
                          key={tool.slug}
                          href={`/tools/${tool.slug}/`}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-[var(--hover)] transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <CategoryIcon category={cat.id} size="sm" />
                            <div className="min-w-0">
                              <div className="text-[13px] font-semibold truncate">
                                {tool.name}
                              </div>
                              <div className="text-[11px] text-[var(--ink-3)] truncate">
                                {tool.description}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-4)] shrink-0" />
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/${cat.id}/`}
                      className="px-3.5 py-2.5 text-[12.5px] font-semibold text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--hover)]"
                    >
                      All {cat.count} →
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
          className="rounded-[var(--r-lg)] border border-[var(--edge-strong)] overflow-hidden grid grid-cols-1 lg:grid-cols-2"
        >
          <div className="bg-[#f2efe8] text-[#161513] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold">
                <span className="px-1.5 py-0.5 rounded bg-[var(--cyan)] text-[#161513] font-mono">
                  12
                </span>
                <span>Privacy</span>
              </div>

              <h2 className="display text-[32px] sm:text-[40px] leading-[0.98]">
                {strings.privacyHeading1}
                <br />
                {strings.privacyHeading2}{" "}
                <span className="inline-block px-2 py-0.5 rounded-[8px] bg-[var(--cyan)]">
                  {strings.privacyHighlight}
                </span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-[12.5px]">
                <div className="flex items-start gap-2.5">
                  <ShieldOff className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold">No uploads</div>
                    <p className="text-[#4d4943]">
                      Files are read by this tab and processed with browser APIs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <UserX className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold">No account</div>
                    <p className="text-[#4d4943]">
                      Nothing to sign in to. No tracking of your files.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold">No cloud AI</div>
                    <p className="text-[#4d4943]">
                      No external processing services, ever.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <WifiOff className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold">Works offline</div>
                    <p className="text-[#4d4943]">
                      Once loaded, the tools keep working without a connection.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Link
                href="/privacy/"
                className="inline-flex items-center gap-2 h-9 px-4 rounded-[var(--r)] bg-[var(--cyan)] text-[#161513] font-semibold text-[13px] tactile"
              >
                <span>{strings.howItWorks}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-[12px] font-semibold text-[var(--ink-3)] mb-3">
                Privacy tools · 36
              </div>
              <div className="divide-y divide-[var(--line-soft)]">
                {privacyTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}/`}
                    className="flex items-center justify-between gap-3 py-2.5 hover:bg-[var(--hover)] px-2 -mx-2 rounded-[var(--r-sm)] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CategoryIcon category="security" size="sm" />
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold truncate">
                          {tool.name}
                        </div>
                        <div className="text-[11.5px] text-[var(--ink-3)] truncate">
                          {tool.description}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-4)] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-[var(--edge)] flex items-center justify-between text-[12px] text-[var(--ink-3)]">
              <span className="inline-flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5" />
                IndexedDB local storage
              </span>
              <Link href="/security/" className="font-semibold hover:text-[var(--ink)]">
                All 36 security tools →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
