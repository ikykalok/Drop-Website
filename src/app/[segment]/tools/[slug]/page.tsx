import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getToolBySlug } from "@/lib/catalog";
import { isNonEnLocale, loadLocaleBundle } from "@/lib/i18n";
import { buildAlternates } from "@/lib/seo";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string; slug: string }>;
}): Promise<Metadata> {
  const { segment, slug } = await params;
  if (!isNonEnLocale(segment)) {
    return { title: "Not found — Drop" };
  }
  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: "Tool not found — Drop" };
  }

  const bundle = await loadLocaleBundle(segment);
  return {
    title: {
      absolute: `${tool.name} — ${bundle.common.brand}`,
    },
    description: `${tool.description}. ${bundle.tools.runsInBrowser}`,
    alternates: buildAlternates(`/tools/${tool.slug}/`, segment),
  };
}

export default async function LocalizedToolPage({
  params,
}: {
  params: Promise<{ segment: string; slug: string }>;
}) {
  const { segment, slug } = await params;
  if (!isNonEnLocale(segment)) {
    notFound();
  }
  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }
  return <ToolWorkspace tool={tool} />;
}
