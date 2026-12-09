import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_TOOLS, getCategoryById, getToolBySlug } from "@/lib/catalog";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd, buildToolPageSchema } from "@/components/seo/JsonLd";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";

export function generateStaticParams() {
  return ALL_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool not found" };

  const category = getCategoryById(tool.primaryCategory);
  const catLabel = category?.shortName ? `${category.shortName} ` : "";

  return buildPageMetadata({
    title: `${tool.name} — Free Browser ${catLabel}Tool`,
    description: `${tool.description}. Free online ${tool.name.toLowerCase()} that runs 100% locally in your browser with zero file uploads.`,
    basePath: `/tools/${tool.slug}/`,
    locale: "en",
    scope: "tool",
  });
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }
  const category = getCategoryById(tool.primaryCategory);
  const schema = buildToolPageSchema({
    tool,
    category,
    path: `/tools/${tool.slug}/`,
  });

  return (
    <>
      <JsonLd data={schema} />
      <ToolWorkspace tool={tool} />
    </>
  );
}
