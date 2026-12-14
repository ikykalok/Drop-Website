import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/jellykit/Providers";
import { buildAlternates } from "@/lib/seo";
import "./globals.css";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fontDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://drop.tools"),
  alternates: buildAlternates("/", "en"),
  title: {
    default: "Drop — 548 Free Local-First Browser Tools",
    template: "%s — Drop",
  },
  description:
    "Drop anything. Images, PDFs, Data, Code, Audio, Video & Files processed directly inside your browser. Zero uploads, zero sign-up.",
  manifest: "/manifest.webmanifest",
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
    title: "Drop — 548 Free Local-First Browser Tools",
    description:
      "Images, PDFs, Data, Code, Audio, Video & Files processed 100% locally in your browser.",
    siteName: "DROP",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "DROP" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Drop — 548 Free Local-First Browser Tools",
    description:
      "Images, PDFs, Data, Code, Audio, Video & Files processed 100% locally in your browser.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#EAF6FF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`h-full ${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
