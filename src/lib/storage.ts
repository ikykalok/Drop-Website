export type ThemeMode = "light" | "dark" | "system";

export interface AppSettings {
  theme: ThemeMode;
  saveRecentFiles: boolean;
  keepFileCopies: boolean;
  sidebarExpanded: boolean;
  locale: string;
}

export interface RecentFileEntry {
  id: string;
  name: string;
  size: number;
  type: string;
  toolSlug?: string;
  thumbnailDataUrl?: string;
  blob?: Blob;
  addedAt: number;
}

export interface RecentToolEntry {
  slug: string;
  visitedAt: number;
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: "light",
  saveRecentFiles: true,
  keepFileCopies: false,
  sidebarExpanded: true,
  locale: "en",
};

const SETTINGS_KEY = "drop_settings";
const FAVORITES_KEY = "drop_favorites";
const RECENT_TOOLS_KEY = "drop_recent_tools";
const DB_NAME = "drop-local-db";
const DB_VERSION = 1;
const STORE_FILES = "recent_files";

const MAX_FILE_COPY_BYTES = 25 * 1024 * 1024; // 25 MB per file copy

export function loadSettings(): AppSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(next: AppSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
}

export function applyTheme(theme: ThemeMode): void {
  if (typeof document === "undefined") return;
  const resolved =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;
  document.documentElement.setAttribute("data-theme", resolved);
  if (resolved === "dark") {
    document.documentElement.classList.add("dark", "night");
    document.body?.classList.add("night");
  } else {
    document.documentElement.classList.remove("dark", "night");
    document.body?.classList.remove("night");
  }
}

export function loadFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(slug: string): string[] {
  const current = loadFavorites();
  const next = current.includes(slug)
    ? current.filter((s) => s !== slug)
    : [slug, ...current];
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function loadRecentTools(): RecentToolEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENT_TOOLS_KEY);
    return raw ? (JSON.parse(raw) as RecentToolEntry[]) : [];
  } catch {
    return [];
  }
}

export function recordRecentTool(slug: string): RecentToolEntry[] {
  if (typeof window === "undefined") return [];
  const current = loadRecentTools().filter((t) => t.slug !== slug);
  const next = [{ slug, visitedAt: Date.now() }, ...current].slice(0, 24);
  try {
    localStorage.setItem(RECENT_TOOLS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function clearToolHistory(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(RECENT_TOOLS_KEY);
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_FILES)) {
        db.createObjectStore(STORE_FILES, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadRecentFiles(): Promise<RecentFileEntry[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_FILES, "readonly");
      const store = tx.objectStore(STORE_FILES);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = (req.result as RecentFileEntry[]) || [];
        rows.sort((a, b) => b.addedAt - a.addedAt);
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function generateImageThumbnail(file: File): Promise<string | undefined> {
  if (!file.type.startsWith("image/")) return undefined;
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const size = 96;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const scale = Math.max(size / img.width, size / img.height);
          const w = img.width * scale;
          const h = img.height * scale;
          ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
          resolve(canvas.toDataURL("image/webp", 0.75));
        } else {
          resolve(undefined);
        }
      } catch {
        resolve(undefined);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(undefined);
    };
    img.src = url;
  });
}

export async function recordRecentFile(
  file: File,
  toolSlug?: string
): Promise<RecentFileEntry | null> {
  const settings = loadSettings();
  if (!settings.saveRecentFiles) return null;

  const thumbnailDataUrl = await generateImageThumbnail(file);
  const keepBlob = settings.keepFileCopies && file.size <= MAX_FILE_COPY_BYTES;

  const entry: RecentFileEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    size: file.size,
    type: file.type || "application/octet-stream",
    toolSlug,
    thumbnailDataUrl,
    blob: keepBlob ? file : undefined,
    addedAt: Date.now(),
  };

  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_FILES, "readwrite");
      const store = tx.objectStore(STORE_FILES);
      store.put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return entry;
  } catch {
    return entry;
  }
}

export async function clearRecentFiles(): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_FILES, "readwrite");
      tx.objectStore(STORE_FILES).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export async function eraseAllLocalData(): Promise<void> {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(FAVORITES_KEY);
    localStorage.removeItem(RECENT_TOOLS_KEY);
  }
  await clearRecentFiles();
}

export async function getLocalStorageEstimate(): Promise<{
  usedBytes: number;
  quotaBytes: number;
}> {
  let usedBytes = 0;
  let quotaBytes = 0;

  if (typeof navigator !== "undefined" && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      usedBytes = est.usage ?? 0;
      quotaBytes = est.quota ?? 0;
    } catch {
      // ignore
    }
  }

  if (usedBytes === 0 && typeof window !== "undefined") {
    for (const key of [SETTINGS_KEY, FAVORITES_KEY, RECENT_TOOLS_KEY]) {
      const v = localStorage.getItem(key);
      if (v) usedBytes += v.length * 2;
    }
  }

  return { usedBytes, quotaBytes };
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const val = bytes / Math.pow(1024, i);
  return `${val >= 10 || i === 0 ? val.toFixed(0) : val.toFixed(1)} ${units[i]}`;
}
