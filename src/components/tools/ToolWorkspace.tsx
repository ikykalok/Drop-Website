"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, GitBranch, Star } from "lucide-react";
import { getCategoryById, getRelatedTools } from "@/lib/catalog";
import type { ToolItem } from "@/lib/catalog-types";
import { formatTemplate, localizePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";
import { ToolIcon } from "@/components/jellykit/ToolIcon";
import { ToolEngineRouter } from "./ToolEngineRouter";

export function ToolWorkspace({ tool }: { tool: ToolItem }) {
  const { locale, t, favorites, toggleFavoriteTool, markToolVisited } = useApp();
  const [relatedOpen, setRelatedOpen] = useState(false);

  const category = getCategoryById(tool.primaryCategory);
  const catShort =
    (t.categories as Record<string, string>)[`${tool.primaryCategory}_short`] ??
    category?.shortName ??
    tool.primaryCategory;
  const related = getRelatedTools(tool, 6);
  const isFav = favorites.includes(tool.slug);
  const lp = (path: string) => localizePath(path, locale);

  useEffect(() => {
    markToolVisited(tool.slug);
  }, [tool.slug, markToolVisited]);

  const breadcrumb = (
    <div className="flex items-center gap-2.5 min-w-0">
      <ToolIcon slug={tool.slug} category={tool.primaryCategory} size="sm" />
      <div className="min-w-0">
        <div className="text-[11px] text-[var(--ink-3)] leading-none mb-0.5">
          <Link href={lp(`/${tool.primaryCategory}/`)} className="hover:underline">
            {catShort}
          </Link>
        </div>
        <h1 className="text-[14px] font-semibold leading-tight truncate text-[var(--ink)]">
          {tool.name}
        </h1>
      </div>

      <button
        type="button"
        onClick={() => toggleFavoriteTool(tool.slug)}
        title={t.navigation.favorites}
        className={cn(
          "p-1.5 rounded-[7px] hover:bg-[var(--hover)] cursor-pointer transition-colors",
          isFav ? "text-[var(--warning)]" : "text-[var(--ink-3)]"
        )}
      >
        <Star className={cn("w-4 h-4", isFav && "fill-current")} />
      </button>

      <div className="relative">
        <button
          type="button"
          onClick={() => setRelatedOpen((o) => !o)}
          className="h-7 px-2.5 rounded-[7px] hover:bg-[var(--hover)] text-[12.5px] font-medium text-[var(--ink-2)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <GitBranch className="w-3.5 h-3.5" />
          <span>{t.tools.related}</span>
          <ChevronDown className="w-3 h-3 opacity-70" />
        </button>

        {relatedOpen && (
          <div
            className="absolute start-0 mt-2 w-[250px] rounded-[12px] glass-surface shadow-[var(--sh-xl)] p-1.5 z-40 animate-pop-in"
            onMouseLeave={() => setRelatedOpen(false)}
          >
            {related.map((r) => (
              <Link
                key={r.slug}
                href={lp(`/tools/${r.slug}/`)}
                onClick={() => setRelatedOpen(false)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-[12.5px] font-medium hover:bg-[var(--hover)] transition-colors"
              >
                <ToolIcon slug={r.slug} category={r.primaryCategory} size="xs" />
                <span className="truncate">{r.name}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <AppShell breadcrumb={breadcrumb}>
      <div
        data-cat={tool.primaryCategory}
        className="flex flex-col min-h-[calc(100vh-64px)]"
      >
        {/* Mobile Tool Title */}
        <div className="lg:hidden px-4 py-3 border-b border-[var(--edge)] flex items-center justify-between gap-2 bg-[var(--paper-2)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <ToolIcon slug={tool.slug} category={tool.primaryCategory} size="sm" />
            <div className="min-w-0">
              <div className="text-[11px] text-[var(--ink-3)]">{catShort}</div>
              <div className="font-semibold text-[14px] truncate text-[var(--ink)]">{tool.name}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => toggleFavoriteTool(tool.slug)}
            className={cn(
              "p-1.5 rounded-[8px] border border-[var(--edge)]",
              isFav
                ? "bg-[var(--primary)] text-[var(--accent-fg)] border-[var(--primary)]"
                : "text-[var(--ink-3)] bg-[var(--surface)]"
            )}
          >
            <Star className={cn("w-4 h-4", isFav && "fill-current")} />
          </button>
        </div>

        {/* Main Interactive Tool Stage */}
        <div className="flex-1 p-4 sm:p-6 max-w-[1320px] w-full mx-auto">
          <ToolEngineRouter tool={tool} />
        </div>

        {/* Status Footer */}
        <div className="px-6 py-2.5 border-t border-[var(--edge)] bg-[var(--paper-2)] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--ink-2)]">
          <span className="local-note">{tool.description}</span>
          <span className="font-mono text-[11.5px] text-[var(--ink-3)]">{t.tools.runsInBrowser}</span>
        </div>

        {/* Below-the-fold How-To & Local-First Info */}
        <section className="max-w-[960px] w-full mx-auto px-4 sm:px-6 py-10 space-y-6 border-t border-[var(--edge)]">
          <div className="space-y-1">
            <h2 className="headline-editorial text-[22px] text-[var(--ink)]">
              {formatTemplate(t.tools.howToolWorks, { tool: tool.name })}
            </h2>
            <p className="text-[13.5px] text-[var(--ink-2)]">
              {tool.description}. {t.tools.howToolWorksDesc}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 nb-card space-y-1.5">
              <div className="font-mono text-[11px] font-medium text-[var(--primary)]">01</div>
              <div className="font-semibold text-[13.5px] text-[var(--ink)]">{t.tools.step1Title}</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">{t.tools.step1Desc}</p>
            </div>
            <div className="p-4 nb-card space-y-1.5">
              <div className="font-mono text-[11px] font-medium text-[var(--primary)]">02</div>
              <div className="font-semibold text-[13.5px] text-[var(--ink)]">{t.tools.step2Title}</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">{t.tools.step2Desc}</p>
            </div>
            <div className="p-4 nb-card space-y-1.5">
              <div className="font-mono text-[11px] font-medium text-[var(--primary)]">03</div>
              <div className="font-semibold text-[13.5px] text-[var(--ink)]">{t.tools.step3Title}</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">{t.tools.step3Desc}</p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
