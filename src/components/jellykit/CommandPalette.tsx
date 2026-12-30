"use client";

import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search } from "lucide-react";
import { searchCatalog } from "@/lib/catalog";
import { localizePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useApp } from "./AppContext";
import { CategoryIcon } from "./CategoryIcon";
import { ToolIcon } from "./ToolIcon";

export function CommandPalette() {
  const { searchOpen, setSearchOpen, locale, t, recentFiles } = useApp();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => searchCatalog(deferredQuery), [deferredQuery]);

  const items = useMemo(() => {
    const list: {
      type: "category" | "tool" | "recent";
      id: string;
      title: string;
      subtitle: string;
      href: string;
      slug?: string;
      category: Parameters<typeof CategoryIcon>[0]["category"];
    }[] = [];

    if (!deferredQuery.trim() && recentFiles.length > 0) {
      for (const f of recentFiles.slice(0, 3)) {
        list.push({
          type: "recent",
          id: `file-${f.id}`,
          title: f.name,
          subtitle: f.toolSlug ? `${f.toolSlug}` : t.navigation.recent,
          href: localizePath(f.toolSlug ? `/tools/${f.toolSlug}/` : "/recent/", locale),
          slug: f.toolSlug,
          category: "files",
        });
      }
    }

    for (const c of results.categories.slice(0, deferredQuery.trim() ? 4 : 9)) {
      const catName =
        (t.categories as Record<string, string>)[`${c.id}_name`] ?? c.name;
      const catDesc =
        (t.categories as Record<string, string>)[`${c.id}_desc`] ?? c.description;
      list.push({
        type: "category",
        id: `cat-${c.id}`,
        title: catName,
        subtitle: catDesc,
        href: localizePath(`/${c.id}/`, locale),
        category: c.id,
      });
    }

    for (const tool of results.tools.slice(0, deferredQuery.trim() ? 24 : 10)) {
      list.push({
        type: "tool",
        id: `tool-${tool.slug}`,
        title: tool.name,
        subtitle: tool.description,
        href: localizePath(`/tools/${tool.slug}/`, locale),
        slug: tool.slug,
        category: tool.primaryCategory,
      });
    }

    return list;
  }, [deferredQuery, results, recentFiles, locale, t]);

  useEffect(() => {
    if (searchOpen) {
      const tId = setTimeout(() => {
        setQuery("");
        setActiveIndex(0);
        inputRef.current?.focus();
      }, 20);
      return () => clearTimeout(tId);
    }
  }, [searchOpen]);

  if (!searchOpen) return null;

  const handleSelect = (href: string) => {
    setSearchOpen(false);
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setSearchOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        items.length ? (prev - 1 + items.length) % items.length : 0
      );
    } else if (e.key === "Enter" && items[activeIndex]) {
      e.preventDefault();
      handleSelect(items[activeIndex].href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[130] flex items-start justify-center bg-black/55 backdrop-blur-sm pt-[12vh] px-4 animate-fade-in"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-[640px] rounded-[16px] glass-surface shadow-[var(--sh-xl)] overflow-hidden animate-pop-in"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        role="dialog"
        aria-modal="true"
        aria-label={t.navigation.search}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--edge)] bg-[var(--surface-2)]/70">
          <Search className="w-4 h-4 text-[var(--primary)] shrink-0" strokeWidth={1.75} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={t.navigation.search}
            className="flex-1 bg-transparent text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-4)] outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="kbd cursor-pointer hover:bg-[var(--surface-3)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <div className="py-12 text-center text-sm text-[var(--ink-3)]">
              {t.errors.noMatches}
            </div>
          ) : (
            items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item.href)}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3 py-2 rounded-[10px] text-start transition-colors cursor-pointer border",
                    isActive
                      ? "bg-[var(--surface-3)] text-[var(--ink)] border-[var(--edge-strong)]"
                      : "border-transparent text-[var(--ink)] hover:bg-[var(--hover)]"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.slug ? (
                      <ToolIcon slug={item.slug} category={item.category} size="sm" />
                    ) : (
                      <CategoryIcon category={item.category} size="sm" />
                    )}
                    <div className="min-w-0 truncate">
                      <span className="font-medium text-[13.5px] me-2">
                        {item.title}
                      </span>
                      <span className="text-[12.5px] text-[var(--ink-3)] truncate">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  {isActive && (
                    <CornerDownLeft className="w-3.5 h-3.5 text-[var(--primary)] shrink-0 rtl-flip" />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--edge)] bg-[var(--surface-2)]/70 text-[11.5px] text-[var(--ink-3)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <span className="kbd">↑</span>
              <span className="kbd">↓</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="kbd">Enter</span>
              {t.common.openAction}
            </span>
          </div>
          <span className="local-note">{t.tools.runsInBrowser}</span>
        </div>
      </div>
    </div>
  );
}
