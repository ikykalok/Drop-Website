"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  detectBrowserLocale,
  EN_BUNDLE,
  extractLocaleFromPath,
  getLocaleOption,
  loadLocaleBundle,
  localizePath,
  type TranslationBundle,
} from "@/lib/i18n";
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
  locale: string;
  isRtl: boolean;
  t: TranslationBundle;
  favorites: string[];
  recentTools: RecentToolEntry[];
  recentFiles: RecentFileEntry[];
  searchOpen: boolean;
  pendingFile: File | null;
  toastMessage: string | null;
  setSearchOpen: (open: boolean) => void;
  setPendingFile: (file: File | null) => void;
  showToast: (msg: string) => void;
  setLocaleAndNavigate: (code: string) => void;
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

const MANUAL_LOCALE_KEY = "drop_locale_manual";
const AUTO_DETECT_SESSION_KEY = "drop_locale_auto_checked";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale: pathLocale } = extractLocaleFromPath(pathname);

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [bundle, setBundle] = useState<TranslationBundle>(EN_BUNDLE);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentTools, setRecentTools] = useState<RecentToolEntry[]>([]);
  const [recentFiles, setRecentFiles] = useState<RecentFileEntry[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const refreshRecentFiles = useCallback(async () => {
    const files = await loadRecentFiles();
    setRecentFiles(files);
  }, []);

  // Hydrate settings, theme, favorites, recent files, and run one-time auto-detection
  useEffect(() => {
    const loaded = loadSettings();
    applyTheme(loaded.theme);
    queueMicrotask(() => {
      setSettings({ ...loaded, locale: pathLocale });
      setFavorites(loadFavorites());
      setRecentTools(loadRecentTools());
      setHydrated(true);
    });
    loadRecentFiles().then(setRecentFiles);

    // Automatic browser language detection on root "/" for first-time visitors
    try {
      const manual = localStorage.getItem(MANUAL_LOCALE_KEY);
      const autoDone = sessionStorage.getItem(AUTO_DETECT_SESSION_KEY);
      if (!manual && !autoDone && pathname === "/") {
        sessionStorage.setItem(AUTO_DETECT_SESSION_KEY, "1");
        const detected = detectBrowserLocale();
        if (detected !== "en") {
          const nextSettings = { ...loaded, locale: detected };
          saveSettings(nextSettings);
          router.replace(localizePath("/", detected));
        }
      }
    } catch {
      // ignore storage access issues
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync URL locale -> HTML lang/dir + lazy load translation catalog
  useEffect(() => {
    const localeOpt = getLocaleOption(pathLocale);
    document.documentElement.lang = localeOpt.code;
    document.documentElement.dir = localeOpt.rtl ? "rtl" : "ltr";

    queueMicrotask(() => {
      setSettings((prev) => {
        if (prev.locale === pathLocale) return prev;
        const next = { ...prev, locale: pathLocale };
        saveSettings(next);
        return next;
      });
    });

    let cancelled = false;
    loadLocaleBundle(pathLocale).then((loadedBundle) => {
      if (!cancelled) setBundle(loadedBundle);
    });
    return () => {
      cancelled = true;
    };
  }, [pathLocale]);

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

  const setLocaleAndNavigate = useCallback(
    (code: string) => {
      try {
        localStorage.setItem(MANUAL_LOCALE_KEY, "1");
      } catch {
        // ignore
      }
      setSettings((prev) => {
        const next = { ...prev, locale: code };
        saveSettings(next);
        return next;
      });
      router.push(localizePath(pathname, code));
    },
    [pathname, router]
  );

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    if (patch.theme) applyTheme(patch.theme);
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  const toggleFavoriteTool = useCallback(
    (slug: string) => {
      setFavorites(toggleFavorite(slug));
    },
    []
  );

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

  const localeOpt = getLocaleOption(pathLocale);

  return (
    <AppContext.Provider
      value={{
        settings,
        locale: pathLocale,
        isRtl: Boolean(localeOpt.rtl),
        t: bundle,
        favorites,
        recentTools,
        recentFiles,
        searchOpen,
        pendingFile,
        toastMessage,
        setSearchOpen,
        setPendingFile,
        showToast,
        setLocaleAndNavigate,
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
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 end-6 z-50 px-4 py-2.5 rounded-[10px] glass-surface text-[var(--ink)] font-medium text-[13px] shadow-[var(--sh-xl)] animate-pop-in"
        >
          {toastMessage}
        </div>
      )}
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
