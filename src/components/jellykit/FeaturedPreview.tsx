import React from "react";
import type { CategoryId } from "@/lib/catalog-types";

export function FeaturedPreview({
  slug,
  category,
}: {
  slug: string;
  category: CategoryId;
}) {
  if (slug === "photo-editor") {
    return (
      <div className="flex items-center gap-4 w-full max-w-[240px]">
        <div className="w-24 h-20 rounded-xl border border-[var(--edge)] bg-[var(--cat-soft)] shadow-[var(--sh-sm)] relative overflow-hidden shrink-0">
          <div className="w-5 h-5 rounded-full bg-[var(--accent-2)] border border-white/60 absolute top-2.5 left-3" />
          <svg
            viewBox="0 0 100 50"
            className="w-full h-10 absolute bottom-0 inset-x-0"
            preserveAspectRatio="none"
          >
            <path
              d="M0 50 L28 18 L52 38 L74 12 L100 50 Z"
              fill="var(--surface)"
              stroke="var(--ink)"
              strokeWidth="3"
            />
          </svg>
        </div>
        <div className="flex-1 space-y-3">
          {[70, 40, 85].map((pct, i) => (
            <div key={i} className="relative h-2 rounded-full bg-[var(--surface)] border border-[var(--edge)]">
              <div
                className="w-3.5 h-3.5 rounded-[3px] bg-[var(--ink)] border border-[var(--edge-strong)] absolute top-1/2 -translate-y-1/2"
                style={{ left: `calc(${pct}% - 7px)` }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "screenshot-studio") {
    return (
      <div className="h-24 w-44 rounded-xl border border-[var(--edge)] bg-[var(--cat-soft)] shadow-[var(--sh-sm)] p-3 flex items-center justify-center">
        <div className="w-full h-full rounded-[4px] bg-[var(--surface)] shadow-[var(--sh)] p-2 flex flex-col justify-between">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
            <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
            <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-[90%] rounded bg-[var(--surface-2)]" />
            <div className="h-1.5 w-[70%] rounded bg-[var(--surface-2)]" />
            <div className="h-1.5 w-[80%] rounded bg-[var(--surface-2)]" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === "image-compress") {
    return (
      <div className="flex items-center gap-3 font-mono text-[10px] font-bold">
        <div className="h-20 w-16 rounded-xl border border-[var(--edge)] bg-[var(--surface-strong)] shadow-[var(--sh-sm)] flex items-center justify-center">
          4.2MB
        </div>
        <span className="text-[14px]">→</span>
        <div className="h-11 w-11 rounded-xl border border-[var(--edge)] bg-[var(--cat-soft)] shadow-[var(--sh-sm)] text-[var(--ink)] flex items-center justify-center">
          980K
        </div>
      </div>
    );
  }

  if (slug === "pdf-editor") {
    return (
      <div className="h-22 w-40 rounded-xl border border-[var(--edge)] bg-[var(--surface-strong)] shadow-[var(--sh-sm)] p-2.5 flex flex-col justify-between">
        <svg viewBox="0 0 120 36" className="w-full h-9">
          <path
            d="M6 26 Q 22 6, 36 22 T 68 18 T 108 24"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="space-y-1">
          <div className="h-0.5 bg-[var(--ink)]" />
          <div className="font-mono text-[9px] font-bold text-[var(--ink-3)] flex justify-between">
            <span>SIGN HERE</span>
            <span>✕</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "pdf-studio") {
    return (
      <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
        <div className="h-14 w-10 rounded-lg border border-[var(--edge)] bg-[var(--surface-strong)] shadow-[var(--sh-sm)] flex items-center justify-center">
          1
        </div>
        <div className="h-14 w-10 rounded-lg border border-[var(--edge)] bg-[var(--surface-strong)] shadow-[var(--sh-sm)] flex items-center justify-center rotate-6">
          2
        </div>
        <div className="h-14 w-10 rounded-lg border border-[var(--edge)] bg-[var(--cat-soft)] shadow-[var(--sh-sm)] text-[var(--ink)] flex items-center justify-center">
          3
        </div>
        <span className="text-[15px] ml-1">↻</span>
      </div>
    );
  }

  if (slug === "pdf-compress") {
    return (
      <div className="flex flex-col items-center gap-1 font-mono text-[11px] font-bold">
        <span className="line-through text-[var(--ink-3)]">12.4 MB</span>
        <span>↓</span>
        <span className="px-2.5 py-1 rounded-[5px] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#161513]">
          3.2 MB
        </span>
      </div>
    );
  }

  if (slug === "csv-studio") {
    return (
      <div className="w-48 rounded-xl border border-[var(--edge)] bg-[var(--surface-strong)] shadow-[var(--sh-sm)] overflow-hidden font-mono text-[9px] font-bold">
        <div className="grid grid-cols-4 bg-[var(--cat-soft)] text-[var(--ink)] border-b border-[var(--edge)] px-2 py-1">
          <span>id</span>
          <span>name</span>
          <span>city</span>
          <span>qty</span>
        </div>
        {[
          ["1", "Ada", "Paris", "12"],
          ["2", "Lin", "Oslo", "8"],
          ["3", "Mo", "Rome", "21"],
        ].map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-4 px-2 py-1 border-b border-[var(--line-soft)] last:border-b-0"
          >
            {r.map((c, j) => (
              <span key={j}>{c}</span>
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (slug === "json-studio") {
    return (
      <div className="rounded-xl border border-[var(--edge)] bg-[var(--surface-strong)] shadow-[var(--sh-sm)] px-3.5 py-2.5 font-mono text-[11px] leading-snug">
        <div>{"{"}</div>
        <div className="pl-3">
          <span className="px-1 rounded bg-[var(--cat)] text-[#161513]">
            &quot;tool&quot;
          </span>
          : &quot;json&quot;,
        </div>
        <div className="pl-3">&quot;local&quot;: true</div>
        <div>{"}"}</div>
      </div>
    );
  }

  if (slug === "regex-tester") {
    return (
      <div className="space-y-2 text-center font-mono text-[11px]">
        <div className="px-2.5 py-1 rounded bg-[var(--surface)] border border-[var(--edge-strong)] font-bold">
          /\d{"{4}"}-\d{"{2}"}/g
        </div>
        <div>
          due{" "}
          <span className="px-1.5 py-0.5 rounded bg-[var(--cat)] text-[#161513] font-bold">
            2025-03
          </span>{" "}
          or{" "}
          <span className="px-1.5 py-0.5 rounded bg-[var(--cat)] text-[#161513] font-bold">
            2025-04
          </span>
        </div>
      </div>
    );
  }

  if (slug === "markdown-editor") {
    return (
      <div className="flex items-center gap-2.5 text-[11px]">
        <div className="p-2 rounded bg-[var(--surface)] border border-[var(--edge-strong)] font-mono">
          # Title
          <br />
          **bold** _it_
        </div>
        <span>→</span>
        <div className="p-2 rounded bg-[var(--surface)] border border-[var(--edge-strong)]">
          <div className="font-extrabold">Title</div>
          <div>
            <strong>bold</strong> <em>it</em>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      data-cat={category}
      className="px-3.5 py-1.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] font-mono text-[12px] text-[var(--ink)] shadow-[var(--sh-sm)]"
    >
      {slug}
    </div>
  );
}
