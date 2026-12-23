import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryById, getToolsByCategory } from "@/lib/catalog";
import { isNonEnLocale, loadLocaleBundle, NON_EN_LOCALES } from "@/lib/i18n";
import { buildAlternates } from "@/lib/seo";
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
    return {
      title: {
        absolute: `${bundle.common.brand} — ${bundle.common.freeToolsBadge}`,
      },
      description: bundle.homepage.heroLeadDesc,
      alternates: buildAlternates("/", segment),
    };
  }

  const category = getCategoryById(segment);
  if (category) {
    return {
      title: {
        absolute: `${category.name} — Local & Free | DROP`,
      },
      description: `${category.description}. 100% browser-local tools.`,
      alternates: buildAlternates(`/${category.id}/`, "en"),
    };
  }

  return { title: "Not Found" };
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
  return <CategoryPageClient category={category} tools={tools} />;
}
