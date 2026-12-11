import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryById, getToolsByCategory } from "@/lib/catalog";
import { isNonEnLocale, loadLocaleBundle } from "@/lib/i18n";
import { buildAlternates } from "@/lib/seo";
import { CategoryPageClient } from "@/components/jellykit/CategoryPageClient";
import ContactPage from "@/app/contact/page";
import FavoritesPage from "@/app/favorites/page";
import PrivacyPage from "@/app/privacy/page";
import RecentPage from "@/app/recent/page";
import SettingsPage from "@/app/settings/page";
import DownloadPage from "@/app/download/page";

export const dynamicParams = true;

const STATIC_SUBPAGES = new Set([
  "contact",
  "download",
  "favorites",
  "privacy",
  "recent",
  "settings",
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string; sub: string }>;
}): Promise<Metadata> {
  const { segment, sub } = await params;
  if (!isNonEnLocale(segment)) {
    return { title: "Not found — Drop" };
  }

  const bundle = await loadLocaleBundle(segment);
  const category = getCategoryById(sub);
  if (category) {
    const cats = bundle.categories as Record<string, string>;
    const catName = cats[`${category.id}_name`] ?? category.name;
    const catDesc = cats[`${category.id}_desc`] ?? category.description;
    return {
      title: `${catName} — ${bundle.common.brand}`,
      description: catDesc,
      alternates: buildAlternates(`/${category.id}/`, segment),
    };
  }

  if (STATIC_SUBPAGES.has(sub)) {
    const titles: Record<string, string> = {
      contact: bundle.navigation.contact,
      download: bundle.download.title,
      favorites: bundle.navigation.favorites,
      privacy: bundle.navigation.privacy,
      recent: bundle.navigation.recent,
      settings: bundle.navigation.settings,
    };
    const isPrivate =
      sub === "favorites" || sub === "recent" || sub === "settings";
    return {
      title: `${titles[sub] ?? sub} — ${bundle.common.brand}`,
      description: bundle.homepage.heroLeadDesc,
      alternates: buildAlternates(`/${sub}/`, segment),
      ...(isPrivate ? { robots: { index: false, follow: true } } : {}),
    };
  }

  return { title: "Not found — Drop" };
}

export default async function LocalizedSubPage({
  params,
}: {
  params: Promise<{ segment: string; sub: string }>;
}) {
  const { segment, sub } = await params;
  if (!isNonEnLocale(segment)) {
    notFound();
  }

  const category = getCategoryById(sub);
  if (category) {
    const tools = getToolsByCategory(category.id);
    return <CategoryPageClient category={category} tools={tools} />;
  }

  switch (sub) {
    case "contact":
      return <ContactPage />;
    case "download":
      return <DownloadPage />;
    case "favorites":
      return <FavoritesPage />;
    case "privacy":
      return <PrivacyPage />;
    case "recent":
      return <RecentPage />;
    case "settings":
      return <SettingsPage />;
    default:
      notFound();
  }
}
