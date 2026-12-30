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

const SEARCH_INDEX = ALL_TOOLS.map((t) => ({
  tool: t,
  name: t.name.toLowerCase(),
  slug: t.slug.toLowerCase(),
  desc: t.description.toLowerCase(),
}));

const CATEGORY_INDEX = CATEGORIES.map((c) => ({
  cat: c,
  haystack: `${c.name} ${c.shortName} ${c.description}`.toLowerCase(),
}));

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

  const categories = CATEGORY_INDEX.filter((c) => c.haystack.includes(q)).map(
    (c) => c.cat
  );

  const exactMatches: ToolItem[] = [];
  const nameMatches: ToolItem[] = [];
  const descMatches: ToolItem[] = [];

  for (const entry of SEARCH_INDEX) {
    if (entry.name === q || entry.slug === q) {
      exactMatches.push(entry.tool);
    } else if (entry.name.includes(q) || entry.slug.includes(q)) {
      nameMatches.push(entry.tool);
    } else if (entry.desc.includes(q)) {
      descMatches.push(entry.tool);
    }
  }

  return {
    categories,
    tools: [...exactMatches, ...nameMatches, ...descMatches].slice(0, 40),
  };
}

export interface FileActionRecommendation {
  actionLabel: string;
  tool: ToolItem;
}

export interface FileDetectionResult {
  badge: string;
  formatLabel: string;
  isRasterImage: boolean;
  primaryTool: string;
  recommendations: FileActionRecommendation[];
  suggestedTools: ToolItem[];
}

function buildRecommendations(
  specs: [actionLabel: string, slug: string][]
): FileActionRecommendation[] {
  const out: FileActionRecommendation[] = [];
  for (const [actionLabel, slug] of specs) {
    const tool = getToolBySlug(slug);
    if (tool) out.push({ actionLabel, tool });
  }
  return out;
}

export function detectToolsForFile(file: File): FileDetectionResult {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  const ext = name.includes(".") ? name.split(".").pop()?.toUpperCase() || "FILE" : "FILE";

  let badge = "File detected";
  let formatLabel = ext;
  let isRasterImage = false;
  let specs: [string, string][] = [
    ["Inspect file", "file-inspector"],
    ["Compute hash", "file-hash"],
    ["View hex", "hex-viewer"],
    ["Add to ZIP", "zip-create"],
    ["Analyze sizes", "file-size-analyzer"],
    ["Rename files", "batch-rename"],
    ["Encrypt file", "encrypt-file"],
  ];

  if (name.endsWith(".md") || name.endsWith(".markdown") || name.endsWith(".mdx")) {
    badge = "Markdown detected";
    formatLabel = "MARKDOWN";
    specs = [
      ["Open in Markdown Editor", "markdown-editor"],
      ["Analyze text", "text-analyzer"],
      ["Count words", "word-counter"],
      ["Compare", "diff-checker"],
      ["Clean text", "text-cleaner"],
      ["Convert to HTML", "markdown-to-html"],
      ["Inspect file", "file-inspector"],
      ["Add to ZIP", "zip-create"],
    ];
  } else if (name.endsWith(".html") || name.endsWith(".htm") || type === "text/html") {
    badge = "HTML detected";
    formatLabel = "HTML";
    specs = [
      ["Format HTML", "html-formatter"],
      ["Convert to Markdown", "html-to-markdown"],
      ["Inspect file", "file-inspector"],
      ["Add to ZIP", "zip-create"],
      ["Analyze sizes", "file-size-analyzer"],
      ["Rename files", "batch-rename"],
      ["Find duplicates", "duplicate-files"],
    ];
  } else if (name.endsWith(".json") || type === "application/json") {
    badge = "JSON detected";
    formatLabel = "JSON";
    specs = [
      ["Open in JSON Studio", "json-studio"],
      ["Format", "json-formatter"],
      ["Validate", "json-validator"],
      ["Convert to CSV", "json-to-csv"],
      ["Convert YAML ⇄ JSON", "yaml-json"],
      ["Compare", "diff-checker"],
      ["Inspect file", "file-inspector"],
    ];
  } else if (name.endsWith(".csv") || name.endsWith(".tsv") || type === "text/csv") {
    badge = "CSV detected";
    formatLabel = name.endsWith(".tsv") ? "TSV" : "CSV";
    specs = [
      ["Open in CSV Studio", "csv-studio"],
      ["Analyze", "csv-analyzer"],
      ["Clean", "csv-cleaner"],
      ["Chart", "csv-chart"],
      ["Validate", "csv-validator"],
      ["Convert to JSON", "csv-to-json"],
      ["Clean text", "text-cleaner"],
    ];
  } else if (name.endsWith(".svg") || type === "image/svg+xml") {
    badge = "SVG detected";
    formatLabel = "SVG";
    specs = [
      ["Open SVG", "svg-tools"],
      ["Optimize SVG", "svg-optimizer"],
      ["Convert to PNG", "svg-to-png"],
      ["Convert format", "image-convert"],
      ["Make favicons", "favicon-generator"],
      ["Inspect file", "file-inspector"],
      ["Add to ZIP", "zip-create"],
    ];
  } else if (
    type.startsWith("image/") ||
    /\.(png|jpe?g|webp|avif|gif|bmp|ico)$/i.test(name)
  ) {
    badge = "Image detected";
    formatLabel = ext === "JPG" ? "JPEG" : ext;
    isRasterImage = true;
    specs = [
      ["Edit in Photo Editor", "photo-editor"],
      ["Compress", "image-compress"],
      ["Resize", "image-resize"],
      ["Crop", "image-crop"],
      ["Convert format", "image-convert"],
      ["View", "image-viewer"],
      ["Present screenshot", "screenshot-studio"],
    ];
  } else if (type === "application/pdf" || name.endsWith(".pdf")) {
    badge = "PDF detected";
    formatLabel = "PDF";
    specs = [
      ["Open in PDF Studio", "pdf-studio"],
      ["Edit in PDF Editor", "pdf-editor"],
      ["View", "pdf-viewer"],
      ["Merge", "pdf-merge"],
      ["Split", "pdf-split"],
      ["Extract pages", "pdf-extract"],
      ["Compress", "pdf-compress"],
    ];
  } else if (name.endsWith(".zip") || type.includes("zip")) {
    badge = "ZIP archive detected";
    formatLabel = "ZIP";
    specs = [
      ["Open ZIP", "zip-tool"],
      ["Inspect file", "file-inspector"],
      ["Add to ZIP", "zip-create"],
      ["Analyze sizes", "file-size-analyzer"],
      ["Rename files", "batch-rename"],
      ["Find duplicates", "duplicate-files"],
      ["Compare files", "file-compare"],
    ];
  } else if (
    type.startsWith("audio/") ||
    /\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(name)
  ) {
    badge = "Audio detected";
    formatLabel = ext;
    specs = [
      ["Inspect audio", "audio-inspector"],
      ["Trim audio", "audio-trimmer"],
      ["Spectrogram", "audio-spectrogram"],
      ["Convert to WAV", "audio-converter"],
      ["Inspect file", "file-inspector"],
      ["Add to ZIP", "zip-create"],
      ["Analyze sizes", "file-size-analyzer"],
    ];
  } else if (
    type.startsWith("video/") ||
    /\.(mp4|mov|mkv|avi|webm)$/i.test(name)
  ) {
    badge = "Video detected";
    formatLabel = name.endsWith(".webm") ? "WebM / Matroska" : ext;
    specs = [
      ["Extract frames", "video-frames"],
      ["Make GIF", "video-to-gif"],
      ["Inspect video", "video-inspector"],
      ["Trim", "video-trim"],
      ["Compress", "video-compress"],
      ["Extract audio", "extract-audio"],
      ["Convert to WAV", "audio-converter"],
    ];
  } else if (
    /\.(ttf|otf|woff2?)$/i.test(name) ||
    type.includes("font")
  ) {
    badge = "Font detected";
    formatLabel = ext;
    specs = [
      ["Preview font", "font-inspector"],
      ["Inspect file", "file-inspector"],
      ["Encode Base64", "base64"],
      ["Add to ZIP", "zip-create"],
      ["Compute hash", "file-hash"],
      ["View hex", "hex-viewer"],
      ["Encrypt file", "encrypt-file"],
    ];
  } else if (
    /\.(txt|log|css|scss|js|jsx|ts|tsx|py|sql|xml|ya?ml|ini|env|sh|bat|ps1)$/i.test(name) ||
    type.startsWith("text/")
  ) {
    badge = "Text detected";
    formatLabel = ext;
    specs = [
      ["Open in Markdown Editor", "markdown-editor"],
      ["Count words", "text-analyzer"],
      ["Clean text", "text-cleaner"],
      ["Compare", "diff-checker"],
      ["Convert case", "case-converter"],
      ["Redact", "text-redactor"],
      ["Inspect file", "file-inspector"],
    ];
  }

  const recommendations = buildRecommendations(specs);

  return {
    badge,
    formatLabel,
    isRasterImage,
    primaryTool: recommendations[0]?.tool.slug ?? "file-inspector",
    recommendations,
    suggestedTools: recommendations.map((r) => r.tool),
  };
}
