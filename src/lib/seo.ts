import type { Metadata } from "next";
import { LOCALES, localizePath } from "./i18n";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://drop.tools"
).replace(/\/$/, "");

export const SITE_NAME = "DROP";
export const SITE_LEGAL_NAME = "DROP Browser Tools";

/**
 * Locales with >= 90% UI/page translation completeness.
 * Only indexable locales are included in sitemap.xml and hreflang clusters
 * to avoid thin/untranslated duplicate index bloat.
 * All 50 locales remain active in the interactive application.
 */
export const INDEXABLE_HUB_LOCALES = ["en", "hi"] as const;
export const INDEXABLE_TOOL_LOCALES = ["en"] as const;

export function isIndexableLocale(
  locale: string,
  scope: "hub" | "tool" = "hub"
): boolean {
  if (scope === "tool") {
    return (INDEXABLE_TOOL_LOCALES as readonly string[]).includes(locale);
  }
  return (INDEXABLE_HUB_LOCALES as readonly string[]).includes(locale);
}

export function buildAlternates(
  basePath: string,
  currentLocale = "en",
  scope: "hub" | "tool" = "hub"
): Metadata["alternates"] {
  const canonicalPath = localizePath(basePath, currentLocale);

  if (!isIndexableLocale(currentLocale, scope)) {
    return {
      canonical: `${SITE_URL}${canonicalPath}`,
    };
  }

  const allowedLocales =
    scope === "tool" ? INDEXABLE_TOOL_LOCALES : INDEXABLE_HUB_LOCALES;

  const languages: Record<string, string> = {
    "x-default": `${SITE_URL}${localizePath(basePath, "en")}`,
  };

  for (const code of allowedLocales) {
    if (LOCALES.some((l) => l.code === code)) {
      languages[code] = `${SITE_URL}${localizePath(basePath, code)}`;
    }
  }

  return {
    canonical: `${SITE_URL}${canonicalPath}`,
    languages,
  };
}

export function buildPageMetadata({
  title,
  description,
  basePath,
  locale = "en",
  scope = "hub",
  noIndex = false,
  ogTitle,
  ogDescription,
}: {
  title: string;
  description: string;
  basePath: string;
  locale?: string;
  scope?: "hub" | "tool";
  noIndex?: boolean;
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  const shouldNoIndex = noIndex || !isIndexableLocale(locale, scope);
  const canonicalPath = localizePath(basePath, locale);
  const fullUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title,
    description,
    alternates: buildAlternates(basePath, locale, scope),
    ...(shouldNoIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url: fullUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: locale.replace("-", "_"),
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: ["/og-image.png"],
    },
  };
}
