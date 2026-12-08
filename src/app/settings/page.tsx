"use client";

import React, { useEffect, useState } from "react";
import { Coffee, Monitor, Moon, Sun, Trash2 } from "lucide-react";
import { formatBytes, getLocalStorageEstimate, type ThemeMode } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell, SOCIAL_LINKS } from "@/components/jellykit/AppShell";

export default function SettingsPage() {
  const {
    settings,
    updateSettings,
    clearRecentFiles,
    clearToolHistory,
    eraseAllLocalData,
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
    { id: "light", label: "Light", icon: <Sun className="w-3.5 h-3.5" /> },
    { id: "dark", label: "Dark", icon: <Moon className="w-3.5 h-3.5" /> },
    { id: "system", label: "System", icon: <Monitor className="w-3.5 h-3.5" /> },
  ];

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-bold">Settings</span>
        </div>
      }
    >
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-1">
          <h1 className="display text-[34px]">Settings</h1>
          <p className="text-[14px] text-[var(--ink-2)] font-medium">
            Preferences and local storage controls for DROP in this browser.
          </p>
        </div>

        {statusMsg && (
          <div className="px-4 py-2.5 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--mint)] text-[#141414] text-[13px] font-bold">
            {statusMsg}
          </div>
        )}

        <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh)] divide-y-2 divide-[var(--edge)] overflow-hidden">
          {/* Theme */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">Theme</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Choose warm cream Light, Dark, or match your system preference.
              </div>
            </div>
            <div className="inline-flex rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] p-1 gap-1">
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => updateSettings({ theme: t.id })}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12.5px] font-bold cursor-pointer transition-colors",
                    settings.theme === t.id
                      ? "bg-[var(--yellow)] text-[#141414] border-2 border-[var(--edge-strong)]"
                      : "text-[var(--ink-3)] hover:text-[var(--ink)] border-2 border-transparent"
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
              <div className="font-bold text-[14px]">Sidebar</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Keep the desktop tool sidebar expanded or collapsed.
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({ sidebarExpanded: !settings.sidebarExpanded })
              }
              className="px-3.5 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--yellow)] hover:text-[#141414] text-[12.5px] font-bold cursor-pointer"
            >
              {settings.sidebarExpanded ? "Expanded" : "Collapsed"}
            </button>
          </div>

          {/* Recent files */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">Recent files</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Track recently opened filenames and thumbnails in IndexedDB.
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  updateSettings({ saveRecentFiles: !settings.saveRecentFiles })
                }
                className={cn(
                  "px-3 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] text-[12.5px] font-bold cursor-pointer",
                  settings.saveRecentFiles
                    ? "bg-[var(--mint)] text-[#141414]"
                    : "bg-[var(--paper-2)] text-[var(--ink-3)]"
                )}
              >
                {settings.saveRecentFiles ? "On" : "Off"}
              </button>
              <button
                type="button"
                onClick={async () => {
                  await clearRecentFiles();
                  refreshUsage();
                  setStatusMsg("Recent files cleared.");
                }}
                className="px-3 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[12.5px] font-bold cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Keep file copies */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">
                Keep copies of recent files
              </div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Store local file blobs up to 25 MB in IndexedDB for instant re-download.
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({ keepFileCopies: !settings.keepFileCopies })
              }
              className={cn(
                "px-3 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] text-[12.5px] font-bold cursor-pointer",
                settings.keepFileCopies
                  ? "bg-[var(--mint)] text-[#141414]"
                  : "bg-[var(--paper-2)] text-[var(--ink-3)]"
              )}
            >
              {settings.keepFileCopies ? "On" : "Off"}
            </button>
          </div>

          {/* Clear tool history */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">Recently used tools</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Clear the list of recently visited tools.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                clearToolHistory();
                refreshUsage();
                setStatusMsg("Tool history cleared.");
              }}
              className="px-3 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[12.5px] font-bold cursor-pointer"
            >
              Clear tool history
            </button>
          </div>

          {/* Erase all local data */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-[14px]">Local data</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Currently using {formatBytes(usage.usedBytes)} in this browser.
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await eraseAllLocalData();
                refreshUsage();
                setStatusMsg("All local DROP data erased from this browser.");
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--danger-soft)] text-[var(--danger)] text-[12.5px] font-bold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Erase all local data
            </button>
          </div>
        </div>

        <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-bold text-[14px]">Support DROP</div>
            <div className="text-[12.5px] text-[var(--ink-3)]">
              548 free tools with zero ads, zero tracking, and zero server uploads.
            </div>
          </div>
          <a
            href={SOCIAL_LINKS.coffee}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 rounded-[var(--r)] bg-[var(--yellow)] text-[#141414] font-bold text-[13px] inline-flex items-center gap-2 tactile"
          >
            <Coffee className="w-4 h-4" />
            Buy me a coffee
          </a>
        </div>
      </div>
    </AppShell>
  );
}
