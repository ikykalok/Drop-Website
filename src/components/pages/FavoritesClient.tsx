"use client";

import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { FAVORITE_STARTER_SLUGS, getToolBySlug } from "@/lib/catalog";
import { localizePath } from "@/lib/i18n";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";
import { CategoryIcon } from "@/components/jellykit/CategoryIcon";

export default function FavoritesPage() {
  const { locale, t, favorites, toggleFavoriteTool } = useApp();
  const lp = (path: string) => localizePath(path, locale);

  const favoriteTools = favorites.map(getToolBySlug).filter(Boolean);
  const starterTools = FAVORITE_STARTER_SLUGS.map(getToolBySlug).filter(Boolean);

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="text-[var(--ink-3)]">{t.navigation.library}</span>
          <span className="text-[var(--ink-4)]">·</span>
          <span className="font-semibold">{t.navigation.favorites}</span>
        </div>
      }
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-2 border-b border-[var(--line-soft)] pb-6">
          <h1 className="display text-[38px] sm:text-[52px]">
            {t.homepage.yourTools}
          </h1>
          <p className="text-[14px] text-[var(--ink-2)]">
            {t.homepage.pinFavoritesDesc}
          </p>
        </div>

        {favoriteTools.length === 0 ? (
          <div className="rounded-[24px] glass-surface p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl border border-[var(--edge)] bg-gradient-to-br from-[#2785e8]/18 to-[#b7b9ff]/28 text-[var(--accent)] flex items-center justify-center shadow-[var(--sh-sm)]">
                <Star className="w-5 h-5" />
              </div>
              <div className="font-bold text-[18px]">{t.errors.noFavoritesYet}</div>
              <p className="text-[13.5px] text-[var(--ink-2)]">
                {t.homepage.pinFavoritesDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[780px]">
              {starterTools.map((tool) =>
                tool ? (
                  <div
                    key={tool.slug}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-[18px] glass-surface hover:bg-[var(--surface-strong)] press"
                  >
                    <Link
                      href={lp(`/tools/${tool.slug}/`)}
                      className="flex items-start gap-3 min-w-0 flex-1"
                    >
                      <CategoryIcon category={tool.primaryCategory} size="md" />
                      <div className="min-w-0">
                        <div className="text-[14px] font-bold truncate hover:underline">
                          {tool.name}
                        </div>
                        <div className="text-[12px] text-[var(--ink-3)] line-clamp-2 mt-0.5">
                          {tool.description}
                        </div>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleFavoriteTool(tool.slug)}
                      title="Pin to favorites"
                      className="p-1.5 rounded-lg hover:bg-[var(--hover)] text-[var(--ink-3)] hover:text-[var(--accent)] cursor-pointer shrink-0 transition-colors"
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
                  className="flex items-center justify-between gap-3 p-3.5 rounded-[16px] glass-surface hover:bg-[var(--surface-strong)] transition-all"
                >
                  <Link
                    href={lp(`/tools/${tool.slug}/`)}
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
                    className="p-1.5 rounded-lg hover:bg-[var(--hover)] text-[var(--accent)] cursor-pointer transition-colors"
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
