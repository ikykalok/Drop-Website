import type { Metadata } from "next";
import { ALL_TOOLS } from "@/lib/catalog";
import { buildPageMetadata } from "@/lib/seo";
import {
  JsonLd,
  buildCollectionPageSchema,
} from "@/components/seo/JsonLd";
import { ToolsDirectoryClient } from "@/components/tools/ToolsDirectoryClient";

const TITLE = `All ${ALL_TOOLS.length} Free Browser Tools — Directory`;
const DESCRIPTION = `Browse all ${ALL_TOOLS.length} free browser-local tools in DROP across images, PDFs, CSV/JSON data, developer utilities, text, design, security, and media. Zero file uploads.`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  basePath: "/tools/",
  locale: "en",
  scope: "tool",
});

export default function ToolsDirectoryPage() {
  const schema = buildCollectionPageSchema({
    name: TITLE,
    description: DESCRIPTION,
    path: "/tools/",
    itemCount: ALL_TOOLS.length,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "All Tools", path: "/tools/" },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <ToolsDirectoryClient />
    </>
  );
}
