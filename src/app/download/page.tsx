import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";
import { DownloadClient } from "@/components/pages/DownloadClient";

export const metadata: Metadata = {
  title: {
    absolute: "Get DROP App — Android & Desktop | DROP",
  },
  description:
    "Download the official DROP Android APK from GitHub Releases. Local-first file tools with zero uploads.",
  alternates: buildAlternates("/download/", "en"),
};

export default function DownloadPage() {
  return <DownloadClient />;
}
