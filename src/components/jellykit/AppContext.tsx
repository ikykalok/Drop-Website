"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { getLocaleOption, getStrings, type UIStrings } from "@/lib/i18n";
import {
  applyTheme,
  clearRecentFiles as clearRecentFilesDB,
  clearToolHistory as clearToolHistoryStorage,
  DEFAULT_SETTINGS,
  eraseAllLocalData as eraseAllLocalDataDB,
  loadFavorites,
  loadRecentFiles,
  loadRecentTools,
  loadSettings,
  recordRecentFile,
  recordRecentTool,
  saveSettings,
  toggleFavorite,
  type AppSettings,
  type RecentFileEntry,
  type RecentToolEntry,
} from "@/lib/storage";

interface AppContextValue {
  settings: AppSettings;
  strings: UIStrings;
  favorites: string[];
  recentTools: RecentToolEntry[];
  recentFiles: RecentFileEntry[];
  searchOpen: boolean;
  pendingFile: File | null;
  setSearchOpen: (open: boolean) => void;
  setPendingFile: (file: File | null) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  toggleFavoriteTool: (slug: string) => void;
  markToolVisited: (slug: string) => void;
  addRecentFile: (file: File, toolSlug?: string) => Promise<void>;
  clearRecentFiles: () => Promise<void>;
  clearToolHistory: () => void;
  eraseAllLocalData: () => Promise<void>;
  refreshRecentFiles: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentTools, setRecentTools] = useState<RecentToolEntry[]>([]);
  const [recentFiles, setRecentFiles] = useState<RecentFileEntry[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const refreshRecentFiles = useCallback(async () => {
    const files = await loadRecentFiles();
    setRecentFiles(files);
  }, []);

  useEffect(() => {
    const loaded = loadSettings();
    setSettings(loaded);
    applyTheme(loaded.theme);
    const localeOpt = getLocaleOption(loaded.locale);
    document.documentElement.lang = localeOpt.code;
    document.documentElement.dir = localeOpt.rtl ? "rtl" : "ltr";

    setFavorites(loadFavorites());
    setRecentTools(loadRecentTools());
    loadRecentFiles().then(setRecentFiles);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hydrated]);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      if (patch.theme) applyTheme(next.theme);
      if (patch.locale) {
        const localeOpt = getLocaleOption(next.locale);
        document.documentElement.lang = localeOpt.code;
        document.documentElement.dir = localeOpt.rtl ? "rtl" : "ltr";
      }
      return next;
    });
  }, []);

  const toggleFavoriteTool = useCallback((slug: string) => {
    setFavorites(toggleFavorite(slug));
  }, []);

  const markToolVisited = useCallback((slug: string) => {
    setRecentTools(recordRecentTool(slug));
  }, []);

  const addRecentFile = useCallback(async (file: File, toolSlug?: string) => {
    const entry = await recordRecentFile(file, toolSlug);
    if (entry) {
      setRecentFiles((prev) => [entry, ...prev].slice(0, 50));
    }
  }, []);

  const clearRecentFiles = useCallback(async () => {
    await clearRecentFilesDB();
    setRecentFiles([]);
  }, []);

  const clearToolHistory = useCallback(() => {
    clearToolHistoryStorage();
    setRecentTools([]);
  }, []);

  const eraseAllLocalData = useCallback(async () => {
    await eraseAllLocalDataDB();
    setSettings(DEFAULT_SETTINGS);
    applyTheme(DEFAULT_SETTINGS.theme);
    setFavorites([]);
    setRecentTools([]);
    setRecentFiles([]);
  }, []);

  const strings = getStrings(settings.locale);

  return (
    <AppContext.Provider
      value={{
        settings,
        strings,
        favorites,
        recentTools,
        recentFiles,
        searchOpen,
        pendingFile,
        setSearchOpen,
        setPendingFile,
        updateSettings,
        toggleFavoriteTool,
        markToolVisited,
        addRecentFile,
        clearRecentFiles,
        clearToolHistory,
        eraseAllLocalData,
        refreshRecentFiles,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
