import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/jellykit/Providers";
import {
  JsonLd,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, buildAlternates } from "@/lib/seo";
import "./globals.css";

const SITE_DESCRIPTION =
  "548 free browser-local tools for images, PDFs, CSV/JSON data, code, text, audio, and video. Files stay on your device with zero uploads or sign-up.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: buildAlternates("/", "en", "hub"),
  title: {
    default: "DROP — 548 Free Browser-Local File & Developer Tools",
    template: "%s — DROP",
  },
  description: SITE_DESCRIPTION,
  manifest: "/manifest.webmanifest",
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "DROP — 548 Free Browser-Local File & Developer Tools",
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DROP — 548 Free Browser-Local File & Developer Tools",
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFE66D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalSchema = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(),
      buildWebSiteSchema(SITE_DESCRIPTION),
    ],
  };

  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className="h-full"
    >
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)] antialiased">
        <JsonLd data={globalSchema} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
