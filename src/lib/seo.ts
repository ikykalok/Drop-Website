import type { Metadata } from "next";
import { LOCALES, localizePath } from "./i18n";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://drop.tools").replace(/\/$/, "");

export function buildAlternates(basePath: string, currentLocale = "en"): Metadata["alternates"] {
  const canonicalPath = localizePath(basePath, currentLocale);
  const languages: Record<string, string> = {
    "x-default": `${SITE_URL}${localizePath(basePath, "en")}`,
  };
  for (const loc of LOCALES) {
    languages[loc.code] = `${SITE_URL}${localizePath(basePath, loc.code)}`;
  }
  return {
    canonical: `${SITE_URL}${canonicalPath}`,
    languages,
  };
}
