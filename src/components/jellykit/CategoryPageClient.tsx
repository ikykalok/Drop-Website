"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { getToolBySlug } from "@/lib/catalog";
import type { CategoryMeta, ToolItem } from "@/lib/catalog-types";
import { AppShell, CategoryBreadCrumb } from "./AppShell";
import { CategoryIcon } from "./CategoryIcon";
import { FeaturedPreview } from "./FeaturedPreview";

type SortMode = "default" | "az" | "za";

const CAREER_HELPFUL_SLUGS = [
  "markdown-editor",
  "pdf-studio",
  "pdf-merge",
  "linkedin-post-image",
  "linkedin-banner-image",
  "profile-picture-maker",
  "word-counter",
  "vcard-qr",
];

export function CategoryPageClient({
  category,
  tools,
}: {
  category: CategoryMeta;
  tools: ToolItem[];
}) {
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState<SortMode>("default");

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = !q
      ? [...tools]
      : tools.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q) ||
            t.slug.toLowerCase().includes(q)
        );

    if (sort === "az") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "za") {
      list.sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [filter, tools, sort]);

  const featuredTools = useMemo(
    () =>
      category.featured
        .map((s) => tools.find((t) => t.slug === s))
        .filter((t): t is ToolItem => Boolean(t)),
    [category.featured, tools]
  );

  const careerTools = useMemo(
    () =>
      CAREER_HELPFUL_SLUGS.map(getToolBySlug).filter(
        (t): t is ToolItem => Boolean(t)
      ),
    []
  );

  return (
    <AppShell breadcrumb={<CategoryBreadCrumb categoryId={category.id} />}>
      <div
        data-cat={category.id}
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"
      >
        {/* Pastel Category Header */}
        <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--cat-tint)] p-6 sm:p-8 shadow-[var(--sh)] flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[12px] font-bold">
              <span className="px-2 py-0.5 rounded-[6px] border-2 border-[var(--edge-strong)] bg-[var(--cat)] text-[#141414] font-mono">
                {category.num}
              </span>
              <span className="text-[var(--ink)]">{category.shortName}</span>
              <span className="text-[var(--ink-3)]">·</span>
              <span className="font-mono text-[var(--ink)]">
                {category.id === "career" ? careerTools.length : tools.length} tools
              </span>
            </div>
            <h1 className="display text-[36px] sm:text-[46px]">
              {category.name}
            </h1>
            <p className="text-[14.5px] text-[var(--ink-2)] max-w-[560px] font-medium">
              {category.description}
            </p>
          </div>

          {category.id !== "career" && (
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <div className="w-full sm:w-[250px] relative">
                <Search className="w-4 h-4 text-[var(--ink)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder={`Filter ${tools.length} tools…`}
                  className="w-full h-10 pl-9 pr-3 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] text-[13px] font-medium outline-none"
                />
              </div>
              <select
                aria-label="Sort tools"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="h-10 px-3 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] text-[12.5px] font-bold outline-none cursor-pointer"
              >
                <option value="default">Sort: Popular</option>
                <option value="az">Sort: A → Z</option>
                <option value="za">Sort: Z → A</option>
              </select>
            </div>
          )}
        </div>

        {/* Career Tools (Sponsor-free) */}
        {category.id === "career" ? (
          <section className="space-y-3">
            <h2 className="label uppercase tracking-wider text-[var(--ink-3)]">
              Resume, Portfolio &amp; Outreach Tools ({careerTools.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {careerTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}/`}
                  className="flex items-center justify-between gap-3 p-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] press"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CategoryIcon category={tool.primaryCategory} size="md" />
                    <div className="min-w-0">
                      <div className="font-bold text-[14px] truncate">
                        {tool.name}
                      </div>
                      <div className="text-[12px] text-[var(--ink-3)] truncate">
                        {tool.description}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ))}
            </div>
          </section>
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
                      className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between press"
                    >
                      <div className="min-h-[130px] bg-[var(--cat-soft)] border-b-2 border-[var(--edge)] p-4 flex items-center justify-center stripes">
                        <FeaturedPreview slug={tool.slug} category={category.id} />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <CategoryIcon category={category.id} size="sm" />
                          <span className="font-black text-[15px]">
                            {tool.name}
                          </span>
                        </div>
                        <p className="text-[12.5px] text-[var(--ink-2)] line-clamp-2">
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
                <div className="p-8 text-center rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--ink-3)]">
                  No tools match &ldquo;{filter}&rdquo;.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filtered.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}/`}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] press"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <CategoryIcon category={category.id} size="md" />
                        <div className="min-w-0">
                          <div className="font-bold text-[13.5px] truncate">
                            {tool.name}
                          </div>
                          <div className="text-[12px] text-[var(--ink-3)] truncate">
                            {tool.description}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[var(--ink)] shrink-0" />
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
