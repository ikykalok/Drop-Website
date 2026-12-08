"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search } from "lucide-react";
import { searchCatalog } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { useApp } from "./AppContext";
import { CategoryIcon } from "./CategoryIcon";

export function CommandPalette() {
  const { searchOpen, setSearchOpen, strings, recentFiles } = useApp();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => searchCatalog(query), [query]);

  const items = useMemo(() => {
    const list: {
      type: "category" | "tool" | "recent";
      id: string;
      title: string;
      subtitle: string;
      href: string;
      category: Parameters<typeof CategoryIcon>[0]["category"];
    }[] = [];

    if (!query.trim() && recentFiles.length > 0) {
      for (const f of recentFiles.slice(0, 3)) {
        list.push({
          type: "recent",
          id: `file-${f.id}`,
          title: f.name,
          subtitle: f.toolSlug ? `Recent file · ${f.toolSlug}` : "Recent file",
          href: f.toolSlug ? `/tools/${f.toolSlug}/` : "/recent/",
          category: "files",
        });
      }
    }

    for (const c of results.categories.slice(0, query.trim() ? 4 : 9)) {
      list.push({
        type: "category",
        id: `cat-${c.id}`,
        title: c.name,
        subtitle: c.description,
        href: `/${c.id}/`,
        category: c.id,
      });
    }

    for (const t of results.tools.slice(0, query.trim() ? 20 : 10)) {
      list.push({
        type: "tool",
        id: `tool-${t.slug}`,
        title: t.name,
        subtitle: t.description,
        href: `/tools/${t.slug}/`,
        category: t.primaryCategory,
      });
    }

    return list;
  }, [query, results, recentFiles]);

  useEffect(() => {
    if (searchOpen) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 backdrop-blur-[2px] pt-[12vh] px-4 animate-fade-in"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-[640px] rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh-xl)] overflow-hidden animate-pop-in"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        role="dialog"
        aria-modal="true"
        aria-label="Search DROP tools"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b-2 border-[var(--edge)] bg-[var(--paper-2)]">
          <Search className="w-4 h-4 text-[var(--ink)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={strings.searchPlaceholder}
            className="flex-1 bg-transparent text-[15px] font-medium text-[var(--ink)] placeholder:text-[var(--ink-4)] outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="kbd cursor-pointer hover:bg-[var(--hover)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <div className="py-12 text-center text-sm text-[var(--ink-3)]">
              No tools or categories match &ldquo;{query}&rdquo;.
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
                    "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[var(--r)] text-left transition-colors cursor-pointer border-2",
                    isActive
                      ? "bg-[var(--yellow)] text-[#141414] border-[var(--edge-strong)]"
                      : "border-transparent text-[var(--ink)] hover:bg-[var(--hover)]"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CategoryIcon category={item.category} size="sm" />
                    <div className="min-w-0 truncate">
                      <span className="font-bold text-[13.5px] mr-2">
                        {item.title}
                      </span>
                      <span
                        className={cn(
                          "text-[12.5px] truncate",
                          isActive ? "text-[#141414]/80" : "text-[var(--ink-3)]"
                        )}
                      >
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  {isActive && (
                    <CornerDownLeft className="w-3.5 h-3.5 shrink-0" />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t-2 border-[var(--edge)] bg-[var(--paper-2)] text-[11.5px] text-[var(--ink-2)] font-medium">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <span className="kbd">↑</span>
              <span className="kbd">↓</span>
              navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="kbd">Enter</span>
              open
            </span>
          </div>
          <span className="local-note">548 tools · runs locally</span>
        </div>
      </div>
    </div>
  );
}
