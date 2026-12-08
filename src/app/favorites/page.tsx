"use client";

import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { FAVORITE_STARTER_SLUGS, getToolBySlug } from "@/lib/catalog";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";
import { CategoryIcon } from "@/components/jellykit/CategoryIcon";

export default function FavoritesPage() {
  const { favorites, toggleFavoriteTool } = useApp();

  const favoriteTools = favorites.map(getToolBySlug).filter(Boolean);
  const starterTools = FAVORITE_STARTER_SLUGS.map(getToolBySlug).filter(Boolean);

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="text-[var(--ink-3)]">Library</span>
          <span className="text-[var(--ink-4)]">·</span>
          <span className="font-semibold">Favorites</span>
        </div>
      }
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-1">
          <h1 className="display text-[32px]">Favorites</h1>
          <p className="text-[14px] text-[var(--ink-3)]">
            Pin the tools you reach for every day. Stored locally in your browser.
          </p>
        </div>

        {favoriteTools.length === 0 ? (
          <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] stripes p-8 space-y-6">
            <div className="text-center space-y-2">
              <Star className="w-7 h-7 text-[var(--ink-3)] mx-auto" />
              <div className="font-bold text-[16px]">No favorites pinned yet</div>
              <p className="text-[13px] text-[var(--ink-3)] max-w-[420px] mx-auto">
                Click the star button inside any tool header, or pick from these popular starter tools:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {starterTools.map((tool) =>
                tool ? (
                  <div
                    key={tool.slug}
                    className="flex items-center justify-between gap-2 p-3 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)]"
                  >
                    <Link
                      href={`/tools/${tool.slug}/`}
                      className="flex items-center gap-2.5 min-w-0 flex-1"
                    >
                      <CategoryIcon category={tool.primaryCategory} size="sm" />
                      <span className="text-[13px] font-semibold truncate hover:underline">
                        {tool.name}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleFavoriteTool(tool.slug)}
                      title="Pin to favorites"
                      className="p-1.5 rounded hover:bg-[var(--hover)] text-[var(--ink-3)] hover:text-[var(--yellow)] cursor-pointer"
                    >
                      <Star className="w-4 h-4" />
                    </button>
                  </div>
                ) : null
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {favoriteTools.map((tool) =>
              tool ? (
                <div
                  key={tool.slug}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)]"
                >
                  <Link
                    href={`/tools/${tool.slug}/`}
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <CategoryIcon category={tool.primaryCategory} size="md" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[13.5px] truncate">
                        {tool.name}
                      </div>
                      <div className="text-[11.5px] text-[var(--ink-3)] truncate">
                        {tool.description}
                      </div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleFavoriteTool(tool.slug)}
                    title="Remove from favorites"
                    className="p-1.5 rounded hover:bg-[var(--hover)] text-[var(--yellow)] cursor-pointer"
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                </div>
              ) : null
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
