import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryById, getToolBySlug } from "@/lib/catalog";
import { isNonEnLocale, loadLocaleBundle, localizePath } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd, buildToolPageSchema } from "@/components/seo/JsonLd";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string; slug: string }>;
}): Promise<Metadata> {
  const { segment, slug } = await params;
  if (!isNonEnLocale(segment)) {
    return { title: "Not found" };
  }
  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: "Tool not found" };
  }

  const bundle = await loadLocaleBundle(segment);
  return buildPageMetadata({
    title: `${tool.name} — ${bundle.common.brand}`,
    description: `${tool.description}. ${bundle.tools.runsInBrowser}`,
    basePath: `/tools/${tool.slug}/`,
    locale: segment,
    scope: "tool",
  });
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
  const category = getCategoryById(tool.primaryCategory);
  const schema = buildToolPageSchema({
    tool,
    category,
    path: localizePath(`/tools/${tool.slug}/`, segment),
  });

  return (
    <>
      <JsonLd data={schema} />
      <ToolWorkspace tool={tool} />
    </>
  );
}
