import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryById, getToolsByCategory } from "@/lib/catalog";
import { CategoryPageClient } from "@/components/jellykit/CategoryPageClient";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.id }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: catId } = await params;
  const category = getCategoryById(catId);
  if (!category) {
    notFound();
  }
  const tools = getToolsByCategory(category.id);

  return <CategoryPageClient category={category} tools={tools} />;
}
