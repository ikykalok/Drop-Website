"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Globe, Search } from "lucide-react";
import { LOCALES } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useApp } from "./AppContext";

export function LanguageSelector({
  compact = false,
  pill = false,
}: {
  compact?: boolean;
  pill?: boolean;
}) {
  const { locale, t, setLocaleAndNavigate } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LOCALES;
    return LOCALES.filter(
      (l) =>
        l.nativeName.toLowerCase().includes(q) ||
        l.englishName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      const tId = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(tId);
    }
  }, [open]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const handleSelect = (code: string) => {
    setOpen(false);
    setLocaleAndNavigate(code);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      handleSelect(filtered[activeIdx].code);
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => {
          setOpen((o) => {
            const next = !o;
            if (next) {
              setQuery("");
              setActiveIdx(0);
            }
            return next;
          });
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.navigation.language}
        className={cn(
          "cursor-pointer transition-colors inline-flex items-center gap-1.5",
          pill
            ? "zk-nav-lang-btn h-8 px-2.5 rounded-full border border-transparent hover:border-current/40 text-[13px] font-medium"
            : "h-8 px-2.5 rounded-full border border-[var(--edge)] bg-[var(--surface-2)] hover:border-[var(--edge-strong)] hover:bg-[var(--surface-3)] text-[12px] font-medium text-[var(--ink)]"
        )}
      >
        <Globe
          className={cn(
            "w-3.5 h-3.5 shrink-0",
            pill ? "opacity-85" : "text-[var(--primary)]"
          )}
          strokeWidth={1.75}
        />
        <span className="font-mono text-[11.5px]">
          {compact ? current.label : `${current.label} · ${current.nativeName}`}
        </span>
        <ChevronDown className="w-3 h-3 opacity-70 shrink-0" />
      </button>

      {open && (
        <div
          onKeyDown={onKeyDown}
          role="dialog"
          aria-label={t.navigation.language}
          className="absolute end-0 mt-2.5 w-[276px] rounded-[16px] glass-surface shadow-[var(--sh-xl)] overflow-hidden z-[120] animate-pop-in text-[var(--ink)]"
        >
          <div className="p-2.5 border-b border-[var(--edge)] bg-[var(--surface-2)]/80 flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-[var(--ink-3)] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIdx(0);
              }}
              placeholder={t.navigation.searchLanguages}
              className="w-full bg-transparent text-[12.5px] font-medium text-[var(--ink)] outline-none placeholder:text-[var(--ink-4)]"
            />
          </div>

          <div
            role="listbox"
            className="max-h-[320px] overflow-y-auto p-1.5 space-y-0.5"
          >
            {filtered.length === 0 ? (
              <div className="py-6 text-center text-xs text-[var(--ink-3)]">
                {t.errors.noMatches}
              </div>
            ) : (
              filtered.map((loc, idx) => {
                const isSelected = loc.code === locale;
                const isHighlighted = idx === activeIdx;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => handleSelect(loc.code)}
                    className={cn(
                      "w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[10px] text-[12.5px] cursor-pointer text-start transition-colors",
                      isSelected
                        ? "bg-[var(--primary)] font-semibold text-[var(--accent-fg)]"
                        : isHighlighted
                        ? "bg-[var(--surface-3)] font-medium text-[var(--ink)]"
                        : "text-[var(--ink-2)] hover:bg-[var(--hover)]"
                    )}
                  >
                    <span className="truncate">
                      <span>{loc.nativeName}</span>
                      <span
                        className={cn(
                          "ms-1.5 text-[11px]",
                          isSelected ? "opacity-80" : "text-[var(--ink-3)]"
                        )}
                      >
                        {loc.englishName}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "text-[10.5px] font-mono shrink-0",
                        isSelected ? "opacity-90" : "text-[var(--ink-3)]"
                      )}
                    >
                      {loc.label}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
