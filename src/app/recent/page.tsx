import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import RecentClient from "@/components/pages/RecentClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Recent Files & Tools",
  description: "Recently opened files and tools stored locally in your browser.",
  basePath: "/recent/",
  locale: "en",
  scope: "tool",
  noIndex: true,
});

export default function RecentPage() {
  return <RecentClient />;
}
