"use client";

import React from "react";
import Link from "next/link";
import { Clock, Download, Trash2 } from "lucide-react";
import { getToolBySlug } from "@/lib/catalog";
import { localizePath } from "@/lib/i18n";
import { formatBytes } from "@/lib/storage";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";
import { ToolIcon } from "@/components/jellykit/ToolIcon";

export default function RecentClient() {
  const { locale, t, recentFiles, recentTools, clearRecentFiles, clearToolHistory } = useApp();
  const lp = (path: string) => localizePath(path, locale);

  const downloadBlob = (name: string, blob?: Blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="text-[var(--ink-3)]">{t.navigation.library}</span>
          <span className="text-[var(--ink-4)]">·</span>
          <span className="font-medium">{t.navigation.recent}</span>
        </div>
      }
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <div className="space-y-1.5 border-b border-[var(--edge)] pb-6">
          <h1 className="headline-editorial text-[32px] sm:text-[40px] text-[var(--ink)]">{t.navigation.recent}</h1>
          <p className="text-[14px] text-[var(--ink-2)]">
            {t.homepage.recentFilesDesc}
          </p>
        </div>

        {/* Recent Files */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="headline-editorial text-[20px]">
              {t.homepage.recentFiles} <span className="font-mono text-[14px] text-[var(--ink-3)]">({recentFiles.length})</span>
            </h2>
            {recentFiles.length > 0 && (
              <button
                type="button"
                onClick={clearRecentFiles}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] btn-editorial-secondary text-[12px] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t.common.clear}
              </button>
            )}
          </div>

          {recentFiles.length === 0 ? (
            <div className="rounded-[16px] border border-dashed border-[var(--edge-strong)] bg-[var(--surface)] p-8 space-y-3">
              <div className="w-10 h-10 rounded-[10px] border border-[var(--edge)] bg-[var(--surface-2)] text-[var(--primary)] flex items-center justify-center">
                <Clock className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div className="font-semibold text-[16px] text-[var(--ink)]">{t.errors.nothingYet}</div>
              <p className="text-[13.5px] text-[var(--ink-2)] max-w-[460px]">
                {t.homepage.recentFilesDesc}
              </p>
              <Link
                href={lp("/")}
                className="inline-block btn-editorial-tertiary text-[13px]"
              >
                {t.errors.dropSomethingDashboard} →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recentFiles.map((f) => (
                <div
                  key={f.id}
                  className="flex items-center justify-between gap-3 p-3.5 nb-card"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {f.thumbnailDataUrl ? (
                      <img
                        src={f.thumbnailDataUrl}
                        alt={f.name}
                        className="w-10 h-10 rounded-[8px] object-cover border border-[var(--edge)] shrink-0"
                      />
                    ) : (
                      <ToolIcon slug={f.toolSlug || "file-inspector"} category="files" size="md" />
                    )}
                    <div className="min-w-0">
                      <div className="font-medium text-[13.5px] truncate text-[var(--ink)]">
                        <bdi>{f.name}</bdi>
                      </div>
                      <div className="font-mono text-[11.5px] text-[var(--ink-3)] tabular-nums">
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
                        className="p-2 rounded-[8px] border border-[var(--edge)] hover:border-[var(--edge-strong)] hover:bg-[var(--surface-2)] cursor-pointer transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {f.toolSlug && (
                      <Link
                        href={lp(`/tools/${f.toolSlug}/`)}
                        className="px-3 py-1.5 rounded-[8px] btn-editorial-secondary text-[12px]"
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
            <h2 className="headline-editorial text-[20px]">
              Recently used tools <span className="font-mono text-[14px] text-[var(--ink-3)]">({recentTools.length})</span>
            </h2>
            {recentTools.length > 0 && (
              <button
                type="button"
                onClick={clearToolHistory}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] btn-editorial-secondary text-[12px] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear history
              </button>
            )}
          </div>

          {recentTools.length === 0 ? (
            <div className="nb-card p-8 text-center space-y-2">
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
                    className="flex items-center gap-3 p-3 nb-card nb-card-hover"
                  >
                    <ToolIcon slug={tool.slug} category={tool.primaryCategory} size="md" />
                    <div className="min-w-0">
                      <div className="font-medium text-[13.5px] truncate text-[var(--ink)]">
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
