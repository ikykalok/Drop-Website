import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd, buildWebPageSchema } from "@/components/seo/JsonLd";
import PrivacyClient from "@/components/pages/PrivacyClient";

const TITLE = "Privacy & Local-First Architecture";
const DESCRIPTION =
  "Learn how DROP processes images, PDFs, data, and media locally inside your browser using WebAssembly, Canvas, Web Workers, and Web Crypto with zero file uploads.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  basePath: "/privacy/",
  locale: "en",
  scope: "tool",
});

export default function PrivacyPage() {
  const schema = buildWebPageSchema({
    name: `${TITLE} — DROP`,
    description: DESCRIPTION,
    path: "/privacy/",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy", path: "/privacy/" },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <PrivacyClient />
    </>
  );
}
