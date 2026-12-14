"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function GlassPanel({
  children,
  className,
  strong = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { strong?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-[20px] border border-[var(--edge)]",
        strong ? "glass-surface-strong" : "glass-surface",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function GlassCard({
  children,
  className,
  interactive = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-[18px] glass-surface p-5",
        interactive &&
          "press hover:bg-[var(--surface-strong)] hover:border-[var(--edge)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function GlassBadge({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "blue" | "lavender" | "mint";
}) {
  const toneClasses = {
    neutral: "bg-[var(--surface-strong)] text-[var(--ink-2)]",
    blue: "bg-gradient-to-r from-[#2785e8]/15 to-[#65b9f2]/20 text-[#1759a6] dark:text-[#93c5fd]",
    lavender: "bg-gradient-to-r from-[#b7b9ff]/28 to-[#d8d5ff]/32 text-[#3b388c] dark:text-[#c4b5fd]",
    mint: "bg-emerald-500/12 text-[#0f7650] dark:text-[#6ee7b7]",
  }[tone];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] px-3 py-1 text-[12px] font-semibold backdrop-blur-md shadow-[var(--sh-sm)]",
        toneClasses,
        className
      )}
    >
      {children}
    </span>
  );
}

export interface GlassNavItem {
  label: string;
  href: string;
  active: boolean;
}

/**
 * Floating Liquid Glass Capsule Navbar with pointer-following & active-settling indicator.
 */
export function GlassNavbar({
  items,
  className,
}: {
  items: GlassNavItem[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  const activeIndex = items.findIndex((item) => item.active);

  const moveToIndex = useCallback((idx: number) => {
    const container = containerRef.current;
    const el = itemRefs.current[idx];
    if (!container || !el) {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    setIndicator({
      left: eRect.left - cRect.left,
      width: eRect.width,
      opacity: 1,
    });
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (activeIndex >= 0) {
        moveToIndex(activeIndex);
      } else {
        setIndicator((prev) => ({ ...prev, opacity: 0 }));
      }
    });
    return () => cancelAnimationFrame(id);
  }, [activeIndex, items, moveToIndex]);

  useEffect(() => {
    const onResize = () => {
      if (activeIndex >= 0) moveToIndex(activeIndex);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex, moveToIndex]);

  return (
    <nav
      aria-label="Primary"
      ref={containerRef}
      onMouseLeave={() => {
        if (activeIndex >= 0) {
          moveToIndex(activeIndex);
        } else {
          setIndicator((prev) => ({ ...prev, opacity: 0 }));
        }
      }}
      className={cn(
        "relative inline-flex items-center gap-0.5 rounded-full p-1 glass-pill",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-white/85 dark:bg-white/15 shadow-[0_2px_10px_rgba(23,43,69,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-200 ease-[var(--ease)]"
        style={{
          left: indicator.left,
          width: indicator.width,
          opacity: indicator.opacity,
        }}
      />
      {items.map((item, idx) => (
        <Link
          key={item.href}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          onMouseEnter={() => moveToIndex(idx)}
          className={cn(
            "relative z-10 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors whitespace-nowrap",
            item.active
              ? "text-[var(--ink)]"
              : "text-[var(--ink-2)] hover:text-[var(--ink)]"
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
