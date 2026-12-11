"use client";

import React, { useEffect, useState } from "react";
import { Coffee, Monitor, Moon, Sun, Trash2 } from "lucide-react";
import { formatBytes, getLocalStorageEstimate, type ThemeMode } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell, SOCIAL_LINKS } from "@/components/jellykit/AppShell";

export default function SettingsPage() {
  const {
    t,
    settings,
    updateSettings,
    clearRecentFiles,
    clearToolHistory,
    eraseAllLocalData,
    showToast,
  } = useApp();
  const [usage, setUsage] = useState<{ usedBytes: number; quotaBytes: number }>({
    usedBytes: 0,
    quotaBytes: 0,
  });
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const refreshUsage = () => {
    getLocalStorageEstimate().then(setUsage);
  };

  useEffect(() => {
    refreshUsage();
  }, []);

  const themes: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { id: "light", label: t.settings.light, icon: <Sun className="w-3.5 h-3.5" /> },
    { id: "dark", label: t.settings.dark, icon: <Moon className="w-3.5 h-3.5" /> },
    { id: "system", label: t.settings.system, icon: <Monitor className="w-3.5 h-3.5" /> },
  ];

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-bold">{t.settings.title}</span>
        </div>
      }
    >
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-1">
          <h1 className="display text-[34px]">{t.settings.title}</h1>
          <p className="text-[14px] text-[var(--ink-2)] font-medium">
            {t.settings.subtitle}
          </p>
        </div>

        {statusMsg && (
          <div className="px-4 py-2.5 rounded-[var(--r)] border border-[var(--sage-muted)]/40 bg-[var(--sage-muted)]/18 text-[var(--sage-deep)] text-[13px] font-semibold">
            {statusMsg}
          </div>
        )}

        <div className="rounded-[var(--r-lg)] border border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh)] divide-y divide-[var(--edge)] overflow-hidden">
          {/* Theme */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">{t.settings.theme}</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                {t.settings.themeDesc}
              </div>
            </div>
            <div className="inline-flex rounded-full border border-[var(--edge-strong)] bg-[var(--paper-2)] p-1 gap-1">
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => updateSettings({ theme: t.id })}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-semibold cursor-pointer transition-colors",
                    settings.theme === t.id
                      ? "bg-[var(--sage-deep)] text-[#f4f5e6]"
                      : "text-[var(--ink-3)] hover:text-[var(--ink)]"
                  )}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">{t.settings.sidebar}</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                {t.settings.sidebarDesc}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({ sidebarExpanded: !settings.sidebarExpanded })
              }
              className="px-3.5 py-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--sage-deep)] hover:text-[#f4f5e6] text-[12.5px] font-semibold cursor-pointer transition-colors"
            >
              {settings.sidebarExpanded ? t.settings.expanded : t.settings.collapsed}
            </button>
          </div>

          {/* Recent files */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">{t.settings.recentFiles}</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                {t.settings.recentFilesDesc}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  updateSettings({ saveRecentFiles: !settings.saveRecentFiles })
                }
                className={cn(
                  "px-3.5 py-1.5 rounded-full border border-[var(--edge-strong)] text-[12.5px] font-semibold cursor-pointer transition-colors",
                  settings.saveRecentFiles
                    ? "bg-[var(--sage-deep)] text-[#f4f5e6] border-[var(--sage-deep)]"
                    : "bg-[var(--paper-2)] text-[var(--ink-3)]"
                )}
              >
                {settings.saveRecentFiles ? t.common.on : t.common.off}
              </button>
              <button
                type="button"
                onClick={async () => {
                  await clearRecentFiles();
                  refreshUsage();
                  setStatusMsg(t.errors.completed);
                  showToast(t.errors.completed);
                }}
                className="px-3.5 py-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[12.5px] font-semibold cursor-pointer"
              >
                {t.common.clear}
              </button>
            </div>
          </div>

          {/* Keep file copies */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">
                {t.settings.keepCopies}
              </div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                {t.settings.keepCopiesDesc}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({ keepFileCopies: !settings.keepFileCopies })
              }
              className={cn(
                "px-3.5 py-1.5 rounded-full border border-[var(--edge-strong)] text-[12.5px] font-semibold cursor-pointer transition-colors",
                settings.keepFileCopies
                  ? "bg-[var(--sage-deep)] text-[#f4f5e6] border-[var(--sage-deep)]"
                  : "bg-[var(--paper-2)] text-[var(--ink-3)]"
              )}
            >
              {settings.keepFileCopies ? t.common.on : t.common.off}
            </button>
          </div>

          {/* Clear tool history */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">{t.settings.toolHistory}</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                {t.settings.toolHistoryDesc}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                clearToolHistory();
                refreshUsage();
                setStatusMsg(t.errors.completed);
                showToast(t.errors.completed);
              }}
              className="px-3 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[12.5px] font-bold cursor-pointer"
            >
              {t.settings.clearToolHistory}
            </button>
          </div>

          {/* Erase all local data */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">{t.settings.localData}</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                {formatBytes(usage.usedBytes)}
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await eraseAllLocalData();
                refreshUsage();
                setStatusMsg(t.errors.completed);
                showToast(t.errors.completed);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[var(--danger)]/35 bg-[var(--danger-soft)] text-[var(--danger)] text-[12.5px] font-semibold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.settings.eraseAll}
            </button>
          </div>
        </div>

        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-bold text-[14px]">{t.settings.supportDrop}</div>
            <div className="text-[12.5px] text-[var(--ink-3)]">
              {t.settings.supportDropDesc}
            </div>
          </div>
          <a
            href={SOCIAL_LINKS.coffee}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-5 rounded-full bg-[var(--sage-deep)] text-[#f4f5e6] font-semibold text-[13px] inline-flex items-center gap-2 tactile-primary"
          >
            <Coffee className="w-4 h-4" />
            {t.navigation.buyMeCoffee}
          </a>
        </div>
      </div>
    </AppShell>
  );
}
