import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd, buildWebPageSchema } from "@/components/seo/JsonLd";
import ContactClient from "@/components/pages/ContactClient";

const TITLE = "Contact DROP — Support, Bug Reports & Tool Requests";
const DESCRIPTION =
  "Report a browser edge case, request a new local-first tool, or reach the DROP team via email, X, GitHub, or Instagram.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  basePath: "/contact/",
  locale: "en",
  scope: "tool",
});

export default function ContactPage() {
  const schema = buildWebPageSchema({
    name: `${TITLE} — DROP`,
    description: DESCRIPTION,
    path: "/contact/",
    pageType: "ContactPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact/" },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <ContactClient />
    </>
  );
}
