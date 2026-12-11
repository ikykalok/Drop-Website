"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { ALL_TOOLS, CATEGORIES, getToolsByCategory } from "@/lib/catalog";
import { formatNumberLocale, localizePath } from "@/lib/i18n";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";
import { CategoryIcon } from "@/components/jellykit/CategoryIcon";

export function ToolsDirectoryClient() {
  const { locale, t } = useApp();
  const [query, setQuery] = useState("");
  const lp = (path: string) => localizePath(path, locale);

  const q = query.trim().toLowerCase();

  const filteredByCategory = useMemo(() => {
    return CATEGORIES.filter((c) => c.id !== "career")
      .map((cat) => {
        const items = getToolsByCategory(cat.id).filter(
          (tool) =>
            !q ||
            tool.name.toLowerCase().includes(q) ||
            tool.description.toLowerCase().includes(q) ||
            tool.slug.toLowerCase().includes(q)
        );
        return { cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [q]);

  const totalMatches = filteredByCategory.reduce(
    (sum, g) => sum + g.items.length,
    0
  );

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <Link href={lp("/")} className="text-[var(--ink-3)] hover:underline">
            {t.navigation.home}
          </Link>
          <span className="text-[var(--ink-4)]">/</span>
          <span className="font-bold">{t.navigation.tools}</span>
        </div>
      }
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="rounded-[var(--r-lg)] border border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh)] p-6 sm:p-8 flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2.5">
            <div className="eyebrow-rule">
              {formatNumberLocale(ALL_TOOLS.length, locale)} {t.navigation.tools} · Browser-Local
            </div>
            <h1 className="display text-[36px] sm:text-[46px] text-[var(--ink)]">
              All Browser Tools
            </h1>
            <p className="text-[14.5px] text-[var(--ink-2)] max-w-[600px]">
              Browse every image, PDF, CSV, JSON, developer, text, design, file, security, and media tool in DROP. Every tool runs locally in your browser with zero file uploads.
            </p>
          </div>

          <div className="w-full sm:w-[290px] relative">
            <Search className="w-4 h-4 text-[var(--ink-3)] absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.tools.filterTools}
              aria-label={t.tools.filterTools}
              className="w-full h-10 ps-9 pe-3 rounded-full border border-[var(--edge-strong)] bg-[var(--field)] text-[var(--ink)] text-[13px] font-medium outline-none focus:border-[var(--sage-muted)]"
            />
          </div>
        </div>

        {/* Category jump links */}
        <nav aria-label="Tool categories" className="flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.id !== "career").map((cat) => (
            <a
              key={cat.id}
              href={`#cat-${cat.id}`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[12.5px] font-medium transition-colors"
            >
              <CategoryIcon category={cat.id} size="xs" />
              <span>{cat.shortName}</span>
              <span className="font-mono text-[11px] text-[var(--ink-3)]">
                {cat.count}
              </span>
            </a>
          ))}
        </nav>

        {q && (
          <div className="text-[13px] font-bold text-[var(--ink-2)]">
            Showing {totalMatches} matching tools
          </div>
        )}

        <div className="space-y-10">
          {filteredByCategory.map(({ cat, items }) => (
            <section
              key={cat.id}
              id={`cat-${cat.id}`}
              data-cat={cat.id}
              className="space-y-4 pt-6 border-t border-[var(--edge)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="display text-[26px]">{cat.name}</h2>
                  <p className="text-[13.5px] text-[var(--ink-2)]">
                    {cat.description}
                  </p>
                </div>
                <Link
                  href={lp(`/${cat.id}/`)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--cat-tint)] text-[12.5px] font-semibold hover:bg-[var(--cat-soft)] transition-colors"
                >
                  <span>Open {cat.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl-flip" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {items.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={lp(`/tools/${tool.slug}/`)}
                    className="flex items-start gap-3 p-3.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] hover:bg-[var(--field)] press"
                  >
                    <CategoryIcon category={cat.id} size="md" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold truncate">
                        {tool.name}
                      </div>
                      <p className="text-[12px] text-[var(--ink-3)] line-clamp-2 mt-0.5">
                        {tool.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
