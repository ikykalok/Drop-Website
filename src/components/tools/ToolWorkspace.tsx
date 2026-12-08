"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, GitBranch, Star } from "lucide-react";
import { getCategoryById, getRelatedTools } from "@/lib/catalog";
import type { ToolItem } from "@/lib/catalog-types";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";
import { CategoryIcon } from "@/components/jellykit/CategoryIcon";
import { ToolEngineRouter } from "./ToolEngineRouter";

export function ToolWorkspace({ tool }: { tool: ToolItem }) {
  const { favorites, toggleFavoriteTool, markToolVisited } = useApp();
  const [relatedOpen, setRelatedOpen] = useState(false);

  const category = getCategoryById(tool.primaryCategory);
  const related = getRelatedTools(tool, 6);
  const isFav = favorites.includes(tool.slug);

  useEffect(() => {
    markToolVisited(tool.slug);
  }, [tool.slug, markToolVisited]);

  const breadcrumb = (
    <div className="flex items-center gap-2.5 min-w-0">
      <CategoryIcon category={tool.primaryCategory} size="md" />
      <div className="min-w-0">
        <div className="text-[11px] text-[var(--ink-3)] leading-none">
          <Link href={`/${tool.primaryCategory}/`} className="hover:underline">
            {category?.shortName ?? tool.primaryCategory}
          </Link>
        </div>
        <h1 className="text-[14.5px] font-bold leading-tight truncate">
          {tool.name}
        </h1>
      </div>

      <button
        type="button"
        onClick={() => toggleFavoriteTool(tool.slug)}
        title={isFav ? "Remove from favorites" : "Add to favorites"}
        className={cn(
          "p-1.5 rounded-[var(--r-sm)] hover:bg-[var(--hover)] cursor-pointer",
          isFav ? "text-[var(--yellow)]" : "text-[var(--ink-3)]"
        )}
      >
        <Star className={cn("w-4 h-4", isFav && "fill-current")} />
      </button>

      <div className="relative">
        <button
          type="button"
          onClick={() => setRelatedOpen((o) => !o)}
          className="h-7 px-2.5 rounded-[var(--r-sm)] hover:bg-[var(--hover)] text-[12.5px] font-medium text-[var(--ink-2)] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <GitBranch className="w-3.5 h-3.5" />
          <span>Related</span>
          <ChevronDown className="w-3 h-3 opacity-70" />
        </button>

        {relatedOpen && (
          <div
            className="absolute left-0 mt-1.5 w-[240px] rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh-lg)] p-1.5 z-40 animate-pop-in"
            onMouseLeave={() => setRelatedOpen(false)}
          >
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/tools/${r.slug}/`}
                onClick={() => setRelatedOpen(false)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--r-sm)] text-[12.5px] hover:bg-[var(--hover)]"
              >
                <CategoryIcon category={r.primaryCategory} size="xs" />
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
        className="flex flex-col min-h-[calc(100vh-56px)]"
      >
        {/* Mobile Tool Title */}
        <div className="lg:hidden px-4 py-3 border-b border-[var(--edge)] flex items-center justify-between gap-2 bg-[var(--paper-2)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <CategoryIcon category={tool.primaryCategory} size="sm" />
            <div className="min-w-0">
              <div className="text-[11px] text-[var(--ink-3)]">
                {category?.shortName}
              </div>
              <div className="font-bold text-[14px] truncate">{tool.name}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => toggleFavoriteTool(tool.slug)}
            className={cn(
              "p-1.5 rounded border border-[var(--edge)]",
              isFav ? "text-[var(--yellow)]" : "text-[var(--ink-3)]"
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
        <div className="px-6 py-2.5 border-t-2 border-[var(--edge)] bg-[var(--paper-2)] flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-[var(--ink-2)]">
          <span className="local-note">{tool.description}</span>
          <span>Runs in this browser · nothing uploaded</span>
        </div>

        {/* Below-the-fold How-To & Local-First Info */}
        <section className="max-w-[960px] w-full mx-auto px-4 sm:px-6 py-10 space-y-6 border-t-2 border-[var(--edge)]">
          <div className="space-y-1">
            <h2 className="headline text-[20px]">How {tool.name} works</h2>
            <p className="text-[13.5px] text-[var(--ink-2)]">
              {tool.description}. Everything executes locally in your browser tab using standard Web APIs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] space-y-1">
              <div className="font-mono text-[11px] font-bold text-[var(--ink-3)]">01</div>
              <div className="font-bold text-[13.5px]">Open or paste</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Drop files, paste from clipboard, or type directly into the workspace.
              </p>
            </div>
            <div className="p-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] space-y-1">
              <div className="font-mono text-[11px] font-bold text-[var(--ink-3)]">02</div>
              <div className="font-bold text-[13.5px]">Adjust locally</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Configure options with instant live previews — zero network latency.
              </p>
            </div>
            <div className="p-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] space-y-1">
              <div className="font-mono text-[11px] font-bold text-[var(--ink-3)]">03</div>
              <div className="font-bold text-[13.5px]">Export result</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Copy output or download generated Blobs directly to your device.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
