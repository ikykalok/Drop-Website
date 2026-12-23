import type { Metadata, Viewport } from "next";
import { Courier_Prime, Special_Elite } from "next/font/google";
import { Providers } from "@/components/jellykit/Providers";
import { buildAlternates } from "@/lib/seo";
import "./globals.css";

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-courier-prime",
  display: "swap",
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-special-elite",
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
  themeColor: "#efeadf",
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
      className={`h-full ${courierPrime.variable} ${specialElite.variable}`}
    >
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
