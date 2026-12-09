import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryById, getToolsByCategory } from "@/lib/catalog";
import { isNonEnLocale, loadLocaleBundle, localizePath } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd, buildCollectionPageSchema } from "@/components/seo/JsonLd";
import { CategoryPageClient } from "@/components/jellykit/CategoryPageClient";
import ContactPage from "@/app/contact/page";
import FavoritesPage from "@/app/favorites/page";
import PrivacyPage from "@/app/privacy/page";
import RecentPage from "@/app/recent/page";
import SettingsPage from "@/app/settings/page";

export const dynamicParams = true;

const STATIC_SUBPAGES = new Set([
  "contact",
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
    return { title: "Not found" };
  }

  const bundle = await loadLocaleBundle(segment);
  const category = getCategoryById(sub);
  if (category) {
    const cats = bundle.categories as Record<string, string>;
    const catName = cats[`${category.id}_name`] ?? category.name;
    const catDesc = cats[`${category.id}_desc`] ?? category.description;
    return buildPageMetadata({
      title: `${catName} — ${bundle.common.brand}`,
      description: catDesc,
      basePath: `/${category.id}/`,
      locale: segment,
      scope: "hub",
    });
  }

  if (STATIC_SUBPAGES.has(sub)) {
    const titles: Record<string, string> = {
      contact: bundle.navigation.contact,
      favorites: bundle.navigation.favorites,
      privacy: bundle.navigation.privacy,
      recent: bundle.navigation.recent,
      settings: bundle.navigation.settings,
    };
    return buildPageMetadata({
      title: `${titles[sub] ?? sub} — ${bundle.common.brand}`,
      description: bundle.homepage.heroLeadDesc,
      basePath: `/${sub}/`,
      locale: segment,
      scope: "tool",
      noIndex: true,
    });
  }

  return { title: "Not found" };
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
    const bundle = await loadLocaleBundle(segment);
    const cats = bundle.categories as Record<string, string>;
    const catName = cats[`${category.id}_name`] ?? category.name;
    const catDesc = cats[`${category.id}_desc`] ?? category.description;
    const path = localizePath(`/${category.id}/`, segment);
    const schema = buildCollectionPageSchema({
      name: catName,
      description: catDesc,
      path,
      inLanguage: segment,
      itemCount: tools.length,
      breadcrumbs: [
        { name: bundle.navigation.home, path: localizePath("/", segment) },
        { name: catName, path },
      ],
    });
    return (
      <>
        <JsonLd data={schema} />
        <CategoryPageClient category={category} tools={tools} />
      </>
    );
  }

  switch (sub) {
    case "contact":
      return <ContactPage />;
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
