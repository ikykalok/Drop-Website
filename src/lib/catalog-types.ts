export type CategoryId =
  | "images"
  | "pdf"
  | "data"
  | "developer"
  | "text"
  | "design"
  | "career"
  | "files"
  | "utilities"
  | "business"
  | "social"
  | "security"
  | "media";

export type EngineId =
  | "image-studio"
  | "image-metadata"
  | "pdf-studio"
  | "pdf-inspector"
  | "data-studio"
  | "dev-studio"
  | "text-studio"
  | "design-studio"
  | "file-studio"
  | "utility-studio"
  | "business-studio"
  | "security-studio"
  | "media-studio";

export interface CategoryMeta {
  id: CategoryId;
  num: string;
  name: string;
  shortName: string;
  description: string;
  count: number;
  featured: string[];
  colorVar: string;
}

export interface ToolItem {
  slug: string;
  name: string;
  description: string;
  primaryCategory: CategoryId;
  categories: CategoryId[];
  engine: EngineId;
  accepts?: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "images",
    num: "01",
    name: "Image tools",
    shortName: "Images",
    description: "Edit, convert, optimize and transform images locally.",
    count: 99,
    featured: ["photo-editor", "screenshot-studio", "image-compress"],
    colorVar: "--blue",
  },
  {
    id: "pdf",
    num: "02",
    name: "PDF tools",
    shortName: "PDF",
    description: "Work with PDFs privately. Merge, split, organize, sign and convert.",
    count: 62,
    featured: ["pdf-editor", "pdf-studio", "pdf-compress"],
    colorVar: "--coral",
  },
  {
    id: "data",
    num: "03",
    name: "Data tools",
    shortName: "Data",
    description: "Explore, clean, chart and convert CSV and JSON.",
    count: 38,
    featured: ["csv-studio", "json-studio", "csv-analyzer"],
    colorVar: "--acid",
  },
  {
    id: "developer",
    num: "04",
    name: "Developer tools",
    shortName: "Developer",
    description: "Formatters, encoders, decoders, generators and references.",
    count: 134,
    featured: ["regex-tester", "diff-checker", "jwt-decoder"],
    colorVar: "--lavender",
  },
  {
    id: "text",
    num: "05",
    name: "Text tools",
    shortName: "Text",
    description: "Write, clean, count and transform text.",
    count: 69,
    featured: ["markdown-editor", "latex-editor", "text-cleaner"],
    colorVar: "--yellow",
  },
  {
    id: "design",
    num: "06",
    name: "Design tools",
    shortName: "Design",
    description: "Color, gradients, CSS, SVG and typography.",
    count: 45,
    featured: ["color-tools", "gradient-generator", "svg-tools"],
    colorVar: "--pink",
  },
  {
    id: "career",
    num: "07",
    name: "Career",
    shortName: "Career",
    description: "Profiles, outreach and career-building tools.",
    count: 8,
    featured: ["markdown-editor", "pdf-studio", "linkedin-banner-image"],
    colorVar: "--sky",
  },
  {
    id: "files",
    num: "08",
    name: "File tools",
    shortName: "Files",
    description: "Inspect, archive, rename, compare and analyze files.",
    count: 17,
    featured: ["file-inspector", "zip-tool", "batch-images"],
    colorVar: "--mint",
  },
  {
    id: "utilities",
    num: "09",
    name: "Utilities",
    shortName: "Utilities",
    description: "Unit converters and everyday calculators.",
    count: 91,
    featured: ["scientific-calculator-pro", "unit-converter", "qr-generator"],
    colorVar: "--orange",
  },
  {
    id: "business",
    num: "10",
    name: "Business tools",
    shortName: "Business",
    description: "Invoices, receipts, quotes and the numbers behind a business.",
    count: 32,
    featured: ["invoice-generator", "receipt-generator", "quote-generator"],
    colorVar: "--tan",
  },
  {
    id: "social",
    num: "11",
    name: "Social tools",
    shortName: "Social",
    description: "Graphics, captions and templates sized for every feed.",
    count: 33,
    featured: ["social-image-maker", "social-character-counter", "caption-formatter"],
    colorVar: "--rose",
  },
  {
    id: "security",
    num: "12",
    name: "Security & Privacy",
    shortName: "Security",
    description: "Passwords, encryption, redaction and metadata removal.",
    count: 36,
    featured: ["password-generator", "text-redactor", "passphrase-generator"],
    colorVar: "--cyan",
  },
  {
    id: "media",
    num: "13",
    name: "Media tools",
    shortName: "Media",
    description: "Audio and video inspection, trimming, recording and conversion.",
    count: 41,
    featured: ["audio-inspector", "audio-trimmer", "video-frames"],
    colorVar: "--magenta",
  },
];

export const QUICK_ACTION_SLUGS = [
  "photo-editor",
  "image-compress",
  "image-convert",
  "pdf-merge",
  "pdf-split",
  "pdf-compress",
  "csv-studio",
  "json-formatter",
  "password-generator",
  "unit-converter",
  "zip-create",
  "word-counter",
];

export const MOST_USED_SLUGS = [
  "photo-editor",
  "image-compress",
  "image-convert",
  "pdf-merge",
  "pdf-editor",
  "pdf-compress",
  "pdf-split",
  "pdf-unlock",
  "json-formatter",
  "regex-tester",
  "diff-checker",
  "qr-generator",
  "password-generator",
  "uuid-generator",
  "base64",
  "timestamp-converter",
];

export const FAVORITE_STARTER_SLUGS = [
  "photo-editor",
  "screenshot-studio",
  "image-compress",
  "pdf-editor",
  "pdf-studio",
  "pdf-compress",
  "pdf-merge",
  "csv-studio",
];
