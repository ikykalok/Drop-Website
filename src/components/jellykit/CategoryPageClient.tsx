"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import type { CategoryMeta, ToolItem } from "@/lib/catalog-types";
import { AppShell, CategoryBreadCrumb } from "./AppShell";
import { CategoryIcon } from "./CategoryIcon";

export function CategoryPageClient({
  category,
  tools,
}: {
  category: CategoryMeta;
  tools: ToolItem[];
}) {
  const [filter, setFilter] = useState("");

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return tools;
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.slug.toLowerCase().includes(q)
    );
  }, [filter, tools]);

  const featuredTools = useMemo(
    () =>
      category.featured
        .map((s) => tools.find((t) => t.slug === s))
        .filter((t): t is ToolItem => Boolean(t)),
    [category.featured, tools]
  );

  return (
    <AppShell breadcrumb={<CategoryBreadCrumb categoryId={category.id} />}>
      <div
        data-cat={category.id}
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"
      >
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[var(--edge)]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--ink-2)]">
              <span className="px-1.5 py-0.5 rounded bg-[var(--cat)] text-[#161513] font-mono">
                {category.num}
              </span>
              <span>{category.shortName}</span>
            </div>
            <h1 className="display text-[36px] sm:text-[44px]">
              {category.name}
            </h1>
            <p className="text-[14.5px] text-[var(--ink-3)] max-w-[560px]">
              {category.description}
            </p>
          </div>

          {category.id !== "career" && (
            <div className="w-full sm:w-[280px] relative">
              <Search className="w-4 h-4 text-[var(--ink-3)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder={`Filter ${tools.length} ${category.shortName.toLowerCase()} tools…`}
                className="w-full h-10 pl-9 pr-3 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] text-[13px] outline-none focus:border-[var(--cat)]"
              />
            </div>
          )}
        </div>

        {/* Career Sponsored Listing */}
        {category.id === "career" ? (
          <div className="max-w-[640px] rounded-[var(--r-lg)] border border-[var(--edge-strong)] bg-[var(--surface)] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[var(--cat)] text-[#161513]">
                Featured Partner
              </span>
              <span className="text-[11.5px] text-[var(--ink-3)]">
                Sponsored
              </span>
            </div>
            <h2 className="headline text-[22px]">Clave</h2>
            <p className="text-[14px] text-[var(--ink-2)] leading-relaxed">
              Build your profile in minutes and get introduced to startup founders, without applying to jobs.
            </p>
            <a
              href="https://jellykit.site/career/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-9 px-4 rounded-[var(--r)] bg-[var(--ink)] text-[var(--paper)] text-[13px] font-semibold tactile"
            >
              <span>Visit Clave</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          <>
            {/* Featured cards when not filtering */}
            {!filter.trim() && featuredTools.length > 0 && (
              <section className="space-y-3">
                <h2 className="label uppercase tracking-wider text-[var(--ink-3)]">
                  Featured
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {featuredTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}/`}
                      className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] overflow-hidden flex flex-col justify-between press"
                    >
                      <div className="h-[96px] bg-[var(--cat-tint)] border-b border-[var(--edge)] p-3.5 flex items-center justify-center grid-paper">
                        <span className="px-3 py-1 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] font-mono text-[12px]">
                          {tool.slug}
                        </span>
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <CategoryIcon category={category.id} size="sm" />
                          <span className="font-bold text-[15px]">
                            {tool.name}
                          </span>
                        </div>
                        <p className="text-[12.5px] text-[var(--ink-3)] line-clamp-2">
                          {tool.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Full Tool Grid */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="label uppercase tracking-wider text-[var(--ink-3)]">
                  All tools ({filtered.length})
                </h2>
              </div>
              {filtered.length === 0 ? (
                <div className="p-8 text-center rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] text-sm text-[var(--ink-3)]">
                  No tools match &ldquo;{filter}&rdquo;.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filtered.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}/`}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] hover:bg-[var(--hover)] press"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <CategoryIcon category={category.id} size="md" />
                        <div className="min-w-0">
                          <div className="font-semibold text-[13.5px] truncate">
                            {tool.name}
                          </div>
                          <div className="text-[12px] text-[var(--ink-3)] truncate">
                            {tool.description}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-4)] shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
}
