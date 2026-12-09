"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";

export default function NotFoundPage() {
  const { setSearchOpen } = useApp();

  return (
    <AppShell>
      <div className="max-w-[600px] mx-auto px-6 py-24 text-center space-y-5">
        <div className="font-mono text-[13px] font-bold px-3 py-1 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] text-[#141414] inline-block">
          404
        </div>
        <h1 className="display text-[36px] sm:text-[42px]">
          This page doesn&apos;t exist
        </h1>
        <p className="text-[14px] text-[var(--ink-3)]">
          Try searching across all 548 local tools with{" "}
          <span className="kbd">⌘K</span> or return to the dashboard.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="h-10 px-4 rounded-[var(--r)] bg-[var(--ink)] text-[var(--paper)] font-semibold text-[13.5px] inline-flex items-center gap-2 tactile"
          >
            <ArrowLeft className="w-4 h-4" />
            Go to dashboard
          </Link>
          <Link
            href="/tools/"
            className="h-10 px-4 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] font-semibold text-[13.5px] inline-flex items-center gap-2"
          >
            Browse all 548 tools
          </Link>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="h-10 px-4 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] font-semibold text-[13.5px] inline-flex items-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            Search tools
          </button>
        </div>
      </div>
    </AppShell>
  );
}
