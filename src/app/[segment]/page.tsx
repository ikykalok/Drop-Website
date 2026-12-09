import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryById, getToolsByCategory } from "@/lib/catalog";
import { isNonEnLocale, loadLocaleBundle, localizePath, NON_EN_LOCALES } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd, buildCollectionPageSchema } from "@/components/seo/JsonLd";
import { CategoryPageClient } from "@/components/jellykit/CategoryPageClient";
import HomePage from "@/app/page";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...CATEGORIES.map((c) => ({ segment: c.id })),
    ...NON_EN_LOCALES.map((code) => ({ segment: code })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string }>;
}): Promise<Metadata> {
  const { segment } = await params;

  if (isNonEnLocale(segment)) {
    const bundle = await loadLocaleBundle(segment);
    return buildPageMetadata({
      title: `${bundle.common.brand} — ${bundle.common.freeToolsBadge}`,
      description: bundle.homepage.heroLeadDesc,
      basePath: "/",
      locale: segment,
      scope: "hub",
    });
  }

  const category = getCategoryById(segment);
  if (category) {
    return buildPageMetadata({
      title: `${category.name} (${category.count} Free Browser Tools)`,
      description: `${category.description} All ${category.count} ${category.name.toLowerCase()} run locally in your browser with zero file uploads.`,
      basePath: `/${category.id}/`,
      locale: "en",
      scope: "hub",
    });
  }

  return { title: "Not found" };
}

export default async function SegmentPage({
  params,
}: {
  params: Promise<{ segment: string }>;
}) {
  const { segment } = await params;

  if (isNonEnLocale(segment)) {
    return <HomePage />;
  }

  const category = getCategoryById(segment);
  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(category.id);
  const path = localizePath(`/${category.id}/`, "en");
  const schema = buildCollectionPageSchema({
    name: category.name,
    description: `${category.description} All ${category.count} tools run locally in your browser.`,
    path,
    itemCount: tools.length,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: category.name, path },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <CategoryPageClient category={category} tools={tools} />
    </>
  );
}
