import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import SettingsClient from "@/components/pages/SettingsClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Settings & Local Storage",
  description: "Configure theme, sidebar layout, and manage local browser storage in DROP.",
  basePath: "/settings/",
  locale: "en",
  scope: "tool",
  noIndex: true,
});

export default function SettingsPage() {
  return <SettingsClient />;
}
