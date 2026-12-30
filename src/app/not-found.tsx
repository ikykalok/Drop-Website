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
        <div className="font-mono text-[12px] font-medium px-3 py-1 rounded-[7px] border border-[var(--edge)] bg-[var(--surface)] text-[var(--primary)] inline-block">
          404
        </div>
        <h1 className="headline-editorial text-[32px] sm:text-[40px] text-[var(--ink)]">
          This page doesn&apos;t exist
        </h1>
        <p className="text-[14.5px] text-[var(--ink-2)]">
          Try searching across all 548 local tools with{" "}
          <span className="kbd">Ctrl</span> <span className="kbd">K</span> or return to the dashboard.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="h-10 px-4 rounded-[10px] btn-editorial-primary text-[13.5px] inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4 rtl-flip" />
            Go to dashboard
          </Link>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="h-10 px-4 rounded-[10px] btn-editorial-secondary text-[13.5px] inline-flex items-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            Search tools
          </button>
        </div>
      </div>
    </AppShell>
  );
}
