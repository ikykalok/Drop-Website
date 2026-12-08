"use client";

import React, { useEffect, useState } from "react";
import { Coffee, Monitor, Moon, Sun, Trash2 } from "lucide-react";
import { formatBytes, getLocalStorageEstimate, type ThemeMode } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";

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
          <span className="font-semibold">Settings</span>
        </div>
      }
    >
      <div className="max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-1">
          <h1 className="display text-[32px]">Settings</h1>
          <p className="text-[14px] text-[var(--ink-3)]">
            Preferences and local storage controls for this browser.
          </p>
        </div>

        {statusMsg && (
          <div className="px-4 py-2.5 rounded-[var(--r)] border border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)] text-[13px] font-medium">
            {statusMsg}
          </div>
        )}

        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] divide-y divide-[var(--edge)]">
          {/* Theme */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-[14px]">Theme</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Choose light, dark, or match your system preference.
              </div>
            </div>
            <div className="inline-flex rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--paper-2)] p-1">
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => updateSettings({ theme: t.id })}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12.5px] font-medium cursor-pointer transition-colors",
                    settings.theme === t.id
                      ? "bg-[var(--surface)] text-[var(--ink)] shadow-[var(--sh-sm)] font-semibold"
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
              <div className="font-semibold text-[14px]">Sidebar</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Keep the desktop tool sidebar expanded or collapsed.
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({ sidebarExpanded: !settings.sidebarExpanded })
              }
              className="px-3.5 py-1.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--hover)] text-[12.5px] font-semibold cursor-pointer"
            >
              {settings.sidebarExpanded ? "Expanded" : "Collapsed"}
            </button>
          </div>

          {/* Recent files */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-[14px]">Recent files</div>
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
                  "px-3 py-1.5 rounded-[var(--r-sm)] border text-[12.5px] font-semibold cursor-pointer",
                  settings.saveRecentFiles
                    ? "border-[var(--success)]/40 bg-[var(--success-soft)] text-[var(--success)]"
                    : "border-[var(--edge-strong)] bg-[var(--paper-2)] text-[var(--ink-3)]"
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
                className="px-3 py-1.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12.5px] font-medium cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Keep file copies */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-[14px]">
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
                "px-3 py-1.5 rounded-[var(--r-sm)] border text-[12.5px] font-semibold cursor-pointer",
                settings.keepFileCopies
                  ? "border-[var(--success)]/40 bg-[var(--success-soft)] text-[var(--success)]"
                  : "border-[var(--edge-strong)] bg-[var(--paper-2)] text-[var(--ink-3)]"
              )}
            >
              {settings.keepFileCopies ? "On" : "Off"}
            </button>
          </div>

          {/* Clear tool history */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-[14px]">Tool history</div>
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
              className="px-3 py-1.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12.5px] font-medium cursor-pointer"
            >
              Clear tool history
            </button>
          </div>

          {/* Erase all local data */}
          <div className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-[14px]">Erase all local data</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Currently using {formatBytes(usage.usedBytes)} in this browser.
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await eraseAllLocalData();
                refreshUsage();
                setStatusMsg("All local Jellykit data erased from this browser.");
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--r-sm)] border border-[var(--danger)]/40 bg-[var(--danger-soft)] text-[var(--danger)] text-[12.5px] font-semibold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Erase all local data
            </button>
          </div>
        </div>

        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-semibold text-[14px]">Support Jellykit</div>
            <div className="text-[12.5px] text-[var(--ink-3)]">
              548 free tools with zero ads on the workspace and zero server uploads.
            </div>
          </div>
          <a
            href="https://buymeacoffee.com"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-4 rounded-[var(--r)] bg-[var(--yellow)] text-[#161513] font-semibold text-[13px] inline-flex items-center gap-2 tactile"
          >
            <Coffee className="w-4 h-4" />
            Buy me a coffee
          </a>
        </div>
      </div>
    </AppShell>
  );
}
