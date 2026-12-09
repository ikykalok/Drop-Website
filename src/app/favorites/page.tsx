import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import FavoritesClient from "@/components/pages/FavoritesClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Pinned Favorites",
  description: "Your locally pinned DROP browser tools stored in this browser.",
  basePath: "/favorites/",
  locale: "en",
  scope: "tool",
  noIndex: true,
});

export default function FavoritesPage() {
  return <FavoritesClient />;
}
