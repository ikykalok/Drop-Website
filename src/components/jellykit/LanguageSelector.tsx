"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Globe, Search } from "lucide-react";
import { LOCALES } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useApp } from "./AppContext";

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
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
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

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
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.navigation.language}
        className="h-8 px-3 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] flex items-center gap-1.5 text-[12px] font-medium cursor-pointer transition-colors"
      >
        <Globe className="w-3.5 h-3.5 shrink-0" />
        <span>{compact ? current.label : `${current.label} · ${current.nativeName}`}</span>
        <ChevronDown className="w-3 h-3 shrink-0" />
      </button>

      {open && (
        <div
          onKeyDown={onKeyDown}
          role="dialog"
          aria-label={t.navigation.language}
          className="absolute end-0 mt-1.5 w-[270px] rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh-lg)] overflow-hidden z-50 animate-pop-in"
        >
          <div className="p-2 border-b border-[var(--edge)] bg-[var(--paper-2)] flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-[var(--ink-3)] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.navigation.searchLanguages}
              className="w-full bg-transparent text-[12.5px] font-medium outline-none placeholder:text-[var(--ink-4)]"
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
                      "w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[var(--r-sm)] text-[12.5px] cursor-pointer text-start",
                      isSelected
                        ? "bg-[var(--sage-muted)]/20 font-semibold text-[var(--sage-deep)] border border-[var(--sage-muted)]/40"
                        : isHighlighted
                        ? "bg-[var(--paper-2)] font-semibold text-[var(--ink)]"
                        : "text-[var(--ink-2)] hover:bg-[var(--hover)]"
                    )}
                  >
                    <span className="truncate">
                      <span className="font-bold">{loc.nativeName}</span>
                      <span className="ms-1.5 text-[11px] opacity-70">
                        {loc.englishName}
                      </span>
                    </span>
                    <span className="text-[10.5px] font-mono font-bold shrink-0 opacity-75">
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
