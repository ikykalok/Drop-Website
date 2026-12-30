"use client";

import React, { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { getToolBySlug } from "@/lib/catalog";
import type { CategoryMeta, ToolItem } from "@/lib/catalog-types";
import { formatNumberLocale, formatTemplate, localizePath } from "@/lib/i18n";
import { useApp } from "./AppContext";
import { AppShell, CategoryBreadCrumb } from "./AppShell";
import { FeaturedPreview } from "./FeaturedPreview";
import { ToolIcon } from "./ToolIcon";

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
  const { locale, t } = useApp();
  const [filter, setFilter] = useState("");
  const deferredFilter = useDeferredValue(filter);
  const [sort, setSort] = useState<SortMode>("default");

  const lp = (path: string) => localizePath(path, locale);

  const catName =
    (t.categories as Record<string, string>)[`${category.id}_name`] ??
    category.name;
  const catShort =
    (t.categories as Record<string, string>)[`${category.id}_short`] ??
    category.shortName;
  const catDesc =
    (t.categories as Record<string, string>)[`${category.id}_desc`] ??
    category.description;

  const filtered = useMemo(() => {
    const q = deferredFilter.trim().toLowerCase();
    const list = !q
      ? [...tools]
      : tools.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.slug.toLowerCase().includes(q)
        );

    if (sort === "az") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "za") {
      list.sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [deferredFilter, tools, sort]);

  const featuredTools = useMemo(
    () =>
      category.featured
        .map((s) => tools.find((item) => item.slug === s))
        .filter((item): item is ToolItem => Boolean(item)),
    [category.featured, tools]
  );

  const careerTools = useMemo(
    () =>
      CAREER_HELPFUL_SLUGS.map(getToolBySlug).filter(
        (item): item is ToolItem => Boolean(item)
      ),
    []
  );

  const displayCount = category.id === "career" ? careerTools.length : tools.length;

  return (
    <AppShell breadcrumb={<CategoryBreadCrumb categoryId={category.id} />}>
      <div
        data-cat={category.id}
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"
      >
        {/* Editorial Category Header */}
        <div className="relative overflow-hidden rounded-[24px] border border-[var(--edge)] bg-[var(--surface-2)] p-6 sm:p-8 flex flex-wrap items-end justify-between gap-5 shadow-[var(--sh-sm)]">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[12px] font-medium">
              <span className="px-2.5 py-0.5 rounded-full border border-[var(--edge)] bg-[var(--surface)] text-[var(--primary)] font-mono tabular-nums">
                {category.num}
              </span>
              <span className="text-[var(--ink-2)]">{catShort}</span>
              <span className="text-[var(--ink-4)]">·</span>
              <span className="font-mono text-[var(--ink-3)] tabular-nums">
                {formatTemplate(t.common.toolsCount, {
                  count: formatNumberLocale(displayCount, locale),
                })}
              </span>
            </div>
            <h1 className="display-editorial text-[36px] sm:text-[46px] text-[var(--ink)]">
              {catName}
            </h1>
            <p className="text-[14.5px] text-[var(--ink-2)] max-w-[560px]">
              {catDesc}
            </p>
          </div>

          {category.id !== "career" && (
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <div className="w-full sm:w-[250px] relative">
                <Search className="w-4 h-4 text-[var(--ink-3)] absolute start-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder={t.tools.filterTools}
                  className="w-full h-10 ps-10 pe-4 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] text-[13px] text-[var(--ink)] outline-none focus:border-[var(--primary)]"
                />
              </div>
              <select
                aria-label={t.tools.sortPopular}
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="h-10 px-4 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] text-[12.5px] font-medium text-[var(--ink)] outline-none focus:border-[var(--primary)] cursor-pointer"
              >
                <option value="default">{t.tools.sortPopular}</option>
                <option value="az">{t.tools.sortAZ}</option>
                <option value="za">{t.tools.sortZA}</option>
              </select>
            </div>
          )}
        </div>

        {/* Career Tools */}
        {category.id === "career" ? (
          <section className="space-y-3">
            <h2 className="label text-[var(--ink-3)]">
              {formatTemplate(t.tools.allToolsCount, {
                count: formatNumberLocale(careerTools.length, locale),
              })}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {careerTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={lp(`/tools/${tool.slug}/`)}
                  className="flex items-center justify-between gap-3 p-4 nb-card nb-card-hover"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ToolIcon
                      slug={tool.slug}
                      category={tool.primaryCategory}
                      size="md"
                    />
                    <div className="min-w-0">
                      <div className="font-medium text-[14px] truncate text-[var(--ink)]">
                        {tool.name}
                      </div>
                      <div className="text-[12px] text-[var(--ink-3)] truncate">
                        {tool.description}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--ink-3)] shrink-0 rtl-flip" />
                </Link>
              ))}
            </div>
          </section>
        ) : (
          <>
            {!filter.trim() && featuredTools.length > 0 && (
              <section className="space-y-3">
                <h2 className="label text-[var(--ink-3)]">{t.homepage.featured}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {featuredTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={lp(`/tools/${tool.slug}/`)}
                      className="nb-card nb-card-hover overflow-hidden flex flex-col justify-between"
                    >
                      <div className="min-h-[130px] bg-[var(--surface-2)] border-b border-[var(--edge)] p-4 flex items-center justify-center stripes">
                        <FeaturedPreview slug={tool.slug} category={category.id} />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <ToolIcon
                            slug={tool.slug}
                            category={category.id}
                            size="sm"
                          />
                          <span className="font-semibold text-[14.5px] text-[var(--ink)]">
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

            <section className="space-y-3 below-fold-band">
              <div className="flex items-center justify-between">
                <h2 className="label text-[var(--ink-3)]">
                  {formatTemplate(t.tools.allToolsCount, {
                    count: formatNumberLocale(filtered.length, locale),
                  })}
                </h2>
              </div>
              {filtered.length === 0 ? (
                <div className="p-8 text-center nb-card text-sm text-[var(--ink-3)]">
                  {t.errors.noMatches}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filtered.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={lp(`/tools/${tool.slug}/`)}
                      className="flex items-center justify-between gap-3 p-3.5 nb-card nb-card-hover"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <ToolIcon
                          slug={tool.slug}
                          category={category.id}
                          size="md"
                        />
                        <div className="min-w-0">
                          <div className="font-medium text-[13.5px] truncate text-[var(--ink)]">
                            {tool.name}
                          </div>
                          <div className="text-[12px] text-[var(--ink-3)] truncate">
                            {tool.description}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[var(--ink-3)] shrink-0 rtl-flip" />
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
