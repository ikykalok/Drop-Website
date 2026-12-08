import type { MetadataRoute } from "next";
import { ALL_TOOLS, CATEGORIES } from "@/lib/catalog";
import { LOCALES, NON_EN_LOCALES, localizePath } from "@/lib/i18n";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://drop.tools").replace(/\/$/, "");

function languageAlternates(basePath: string): Record<string, string> {
  const languages: Record<string, string> = {
    "x-default": `${SITE_URL}${localizePath(basePath, "en")}`,
  };
  for (const loc of LOCALES) {
    languages[loc.code] = `${SITE_URL}${localizePath(basePath, loc.code)}`;
  }
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const basePages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    ...CATEGORIES.map((c) => ({
      path: `/${c.id}/`,
      priority: 0.85,
      changeFrequency: "weekly" as const,
    })),
    { path: "/privacy/", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.5, changeFrequency: "monthly" as const },
  ];

  for (const page of basePages) {
    const alternates = { languages: languageAlternates(page.path) };
    entries.push({
      url: `${SITE_URL}${localizePath(page.path, "en")}`,
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates,
    });
    for (const code of NON_EN_LOCALES) {
      entries.push({
        url: `${SITE_URL}${localizePath(page.path, code)}`,
        lastModified: now,
        changeFrequency: page.changeFrequency,
        priority: Math.max(0.4, page.priority - 0.1),
        alternates,
      });
    }
  }

  for (const tool of ALL_TOOLS) {
    const toolPath = `/tools/${tool.slug}/`;
    entries.push({
      url: `${SITE_URL}${toolPath}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { languages: languageAlternates(toolPath) },
    });
  }

  return entries;
}
