import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_TOOLS, getToolBySlug } from "@/lib/catalog";
import { buildAlternates } from "@/lib/seo";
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
  if (!tool) return { title: "Tool Not Found" };
  return {
    title: {
      absolute: `${tool.name} — Free Local Tool | DROP`,
    },
    description: `${tool.description}. Runs 100% locally in your browser.`,
    alternates: buildAlternates(`/tools/${tool.slug}/`, "en"),
  };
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
  return <ToolWorkspace tool={tool} />;
}
