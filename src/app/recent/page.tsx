"use client";

import React from "react";
import Link from "next/link";
import { Clock, Download, FileIcon, Trash2 } from "lucide-react";
import { getToolBySlug } from "@/lib/catalog";
import { localizePath } from "@/lib/i18n";
import { formatBytes } from "@/lib/storage";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";
import { CategoryIcon } from "@/components/jellykit/CategoryIcon";

export default function RecentPage() {
  const { locale, t, recentFiles, recentTools, clearRecentFiles, clearToolHistory } = useApp();
  const lp = (path: string) => localizePath(path, locale);

  const downloadBlob = (name: string, blob?: Blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="text-[var(--ink-3)]">{t.navigation.library}</span>
          <span className="text-[var(--ink-4)]">·</span>
          <span className="font-semibold">{t.navigation.recent}</span>
        </div>
      }
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <div className="space-y-1">
          <h1 className="display text-[32px]">{t.navigation.recent}</h1>
          <p className="text-[14px] text-[var(--ink-3)]">
            {t.homepage.recentFilesDesc}
          </p>
        </div>

        {/* Recent Files */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="headline text-[18px]">
              {t.homepage.recentFiles} ({recentFiles.length})
            </h2>
            {recentFiles.length > 0 && (
              <button
                type="button"
                onClick={clearRecentFiles}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12px] font-bold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t.common.clear}
              </button>
            )}
          </div>

          {recentFiles.length === 0 ? (
            <div className="rounded-[var(--r-lg)] border-2 border-dashed border-[var(--edge-strong)] bg-[var(--surface)] stripes p-8 space-y-3">
              <div className="w-10 h-10 rounded-[10px] bg-[var(--yellow)] text-[#141414] border-2 border-[var(--edge-strong)] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div className="font-black text-[18px]">{t.errors.nothingYet}</div>
              <p className="text-[13.5px] text-[var(--ink-2)] max-w-[460px]">
                {t.homepage.recentFilesDesc}
              </p>
              <Link
                href={lp("/")}
                className="inline-block text-[13px] font-bold underline hover:text-[var(--ink)]"
              >
                {t.errors.dropSomethingDashboard} →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recentFiles.map((f) => (
                <div
                  key={f.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {f.thumbnailDataUrl ? (
                      <img
                        src={f.thumbnailDataUrl}
                        alt={f.name}
                        className="w-11 h-11 rounded-[6px] object-cover border border-[var(--edge)] shrink-0"
                      />
                    ) : (
                      <CategoryIcon category="files" size="md" />
                    )}
                    <div className="min-w-0">
                      <div className="font-semibold text-[13.5px] truncate">
                        {f.name}
                      </div>
                      <div className="text-[11.5px] text-[var(--ink-3)]">
                        {formatBytes(f.size)} · {new Date(f.addedAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {f.blob && (
                      <button
                        type="button"
                        onClick={() => downloadBlob(f.name, f.blob)}
                        title="Download saved copy"
                        className="p-2 rounded-[var(--r-sm)] border border-[var(--edge)] hover:bg-[var(--hover)] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {f.toolSlug && (
                      <Link
                        href={lp(`/tools/${f.toolSlug}/`)}
                        className="px-2.5 py-1.5 rounded-[var(--r-sm)] bg-[var(--surface-2)] hover:bg-[var(--active)] text-[12px] font-bold"
                      >
                        {t.common.openAction}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recently Used Tools */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="headline text-[18px]">
              Recently used tools ({recentTools.length})
            </h2>
            {recentTools.length > 0 && (
              <button
                type="button"
                onClick={clearToolHistory}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12px] font-medium cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear history
              </button>
            )}
          </div>

          {recentTools.length === 0 ? (
            <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-8 text-center space-y-2">
              <Clock className="w-6 h-6 text-[var(--ink-3)] mx-auto" />
              <div className="font-semibold text-[14px]">No tool history yet</div>
              <p className="text-[13px] text-[var(--ink-3)]">
                Tools you visit will appear here for quick access.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {recentTools.map((entry) => {
                const tool = getToolBySlug(entry.slug);
                if (!tool) return null;
                return (
                  <Link
                    key={entry.slug}
                    href={lp(`/tools/${tool.slug}/`)}
                    className="flex items-center gap-3 p-3 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] press"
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
                );
              })}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
