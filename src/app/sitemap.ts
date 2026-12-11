import type { MetadataRoute } from "next";
import { ALL_TOOLS, CATEGORIES } from "@/lib/catalog";
import { localizePath } from "@/lib/i18n";
import { INDEXABLE_HUB_LOCALES, SITE_URL } from "@/lib/seo";

function hubAlternates(basePath: string): Record<string, string> {
  const languages: Record<string, string> = {
    "x-default": `${SITE_URL}${localizePath(basePath, "en")}`,
  };
  for (const code of INDEXABLE_HUB_LOCALES) {
    languages[code] = `${SITE_URL}${localizePath(basePath, code)}`;
  }
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const hubPages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    ...CATEGORIES.map((c) => ({
      path: `/${c.id}/`,
      priority: 0.85,
      changeFrequency: "weekly" as const,
    })),
  ];

  for (const page of hubPages) {
    const alternates = { languages: hubAlternates(page.path) };
    for (const code of INDEXABLE_HUB_LOCALES) {
      entries.push({
        url: `${SITE_URL}${localizePath(page.path, code)}`,
        lastModified: now,
        changeFrequency: page.changeFrequency,
        priority: code === "en" ? page.priority : Math.max(0.5, page.priority - 0.1),
        alternates,
      });
    }
  }

  // English-only canonical directory & informational pages
  const staticPages = [
    { path: "/tools/", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/download/", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/privacy/", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.5, changeFrequency: "monthly" as const },
  ];

  for (const page of staticPages) {
    entries.push({
      url: `${SITE_URL}${page.path}`,
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    });
  }

  // All 548 individual tool pages (canonical English URLs)
  for (const tool of ALL_TOOLS) {
    entries.push({
      url: `${SITE_URL}/tools/${tool.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  return entries;
}
