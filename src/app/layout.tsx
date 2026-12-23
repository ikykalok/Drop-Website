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
    default: "DROP — 548+ Local Browser Tools",
    template: "%s | DROP",
  },
  description:
    "Drop anything. Images, PDFs, Data, Code, Audio, Video & Files processed directly inside your browser. Zero uploads, zero sign-up.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png?v=3", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png?v=3", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "DROP — 548+ Local Browser Tools",
    description:
      "Images, PDFs, Data, Code, Audio, Video & Files processed 100% locally in your browser.",
    siteName: "DROP",
    type: "website",
    images: [{ url: "/og-image.png?v=3", width: 1200, height: 630, alt: "DROP" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DROP — 548+ Local Browser Tools",
    description:
      "Images, PDFs, Data, Code, Audio, Video & Files processed 100% locally in your browser.",
    images: ["/og-image.png?v=3"],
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
