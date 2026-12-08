import { CATALOG } from "./catalog-data";
import {
  CATEGORIES,
  type CategoryId,
  type CategoryMeta,
  type ToolItem,
} from "./catalog-types";

export * from "./catalog-types";

export const ALL_TOOLS: ToolItem[] = CATALOG.tools;
export const TOOLS_BY_SLUG: Record<string, ToolItem> = CATALOG.bySlug;
export const TOOLS_BY_CATEGORY: Record<CategoryId, ToolItem[]> = CATALOG.byCategory;

export function getCategoryById(id: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS_BY_SLUG[slug];
}

export function getToolsByCategory(id: CategoryId): ToolItem[] {
  return TOOLS_BY_CATEGORY[id] ?? [];
}

export function getRelatedTools(tool: ToolItem, limit = 6): ToolItem[] {
  const pool = TOOLS_BY_CATEGORY[tool.primaryCategory] ?? [];
  return pool.filter((t) => t.slug !== tool.slug).slice(0, limit);
}

export function searchCatalog(query: string): {
  categories: CategoryMeta[];
  tools: ToolItem[];
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      categories: CATEGORIES,
      tools: ALL_TOOLS.slice(0, 24),
    };
  }

  const categories = CATEGORIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.shortName.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
  );

  const exactMatches: ToolItem[] = [];
  const nameMatches: ToolItem[] = [];
  const descMatches: ToolItem[] = [];

  for (const t of ALL_TOOLS) {
    const n = t.name.toLowerCase();
    const s = t.slug.toLowerCase();
    const d = t.description.toLowerCase();
    if (n === q || s === q) {
      exactMatches.push(t);
    } else if (n.includes(q) || s.includes(q)) {
      nameMatches.push(t);
    } else if (d.includes(q)) {
      descMatches.push(t);
    }
  }

  return {
    categories,
    tools: [...exactMatches, ...nameMatches, ...descMatches].slice(0, 40),
  };
}

export interface FileDetectionResult {
  kind: string;
  primaryTool: string;
  suggestedTools: ToolItem[];
}

export function detectToolsForFile(file: File): FileDetectionResult {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  let kind = "File";
  let slugs: string[] = ["file-inspector", "file-hash", "hex-viewer", "zip-create", "encrypt-file"];

  if (name.endsWith(".svg") || type === "image/svg+xml") {
    kind = "SVG Vector";
    slugs = ["svg-tools", "svg-optimizer", "svg-to-png", "svg-inspector"];
  } else if (type.startsWith("image/") || /\.(png|jpe?g|webp|avif|gif|bmp|ico)$/i.test(name)) {
    kind = "Image";
    slugs = ["photo-editor", "image-compress", "image-convert", "image-resize", "image-metadata", "screenshot-studio"];
  } else if (type === "application/pdf" || name.endsWith(".pdf")) {
    kind = "PDF Document";
    slugs = ["pdf-editor", "pdf-compress", "pdf-merge", "pdf-split", "pdf-to-images", "pdf-to-text", "pdf-inspector"];
  } else if (name.endsWith(".csv") || name.endsWith(".tsv") || type === "text/csv") {
    kind = "CSV / Table";
    slugs = ["csv-studio", "csv-analyzer", "csv-cleaner", "csv-chart", "csv-to-json"];
  } else if (name.endsWith(".json") || type === "application/json") {
    kind = "JSON";
    slugs = ["json-formatter", "json-studio", "json-viewer", "json-to-csv", "json-to-typescript", "yaml-json"];
  } else if (name.endsWith(".zip") || type.includes("zip")) {
    kind = "ZIP Archive";
    slugs = ["zip-tool", "zip-browser", "file-inspector", "file-hash"];
  } else if (type.startsWith("audio/") || /\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(name)) {
    kind = "Audio";
    slugs = ["audio-inspector", "audio-trimmer", "audio-waveform", "audio-converter", "audio-volume"];
  } else if (type.startsWith("video/") || /\.(mp4|mov|mkv|avi|webm)$/i.test(name)) {
    kind = "Video";
    slugs = ["video-inspector", "video-frames", "video-thumbnails", "video-to-gif", "extract-audio", "video-trim"];
  } else if (/\.(md|markdown|txt|log|tex|html|css|js|ts|tsx|py|sql|xml|ya?ml)$/i.test(name) || type.startsWith("text/")) {
    kind = "Text / Code";
    slugs = ["markdown-editor", "text-analyzer", "word-counter", "diff-checker", "text-cleaner"];
  } else if (/\.(ttf|otf|woff2?)$/i.test(name)) {
    kind = "Font";
    slugs = ["font-inspector", "file-inspector", "base64"];
  }

  const suggestedTools = slugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolItem => Boolean(t));

  return {
    kind,
    primaryTool: suggestedTools[0]?.slug ?? "file-inspector",
    suggestedTools,
  };
}
