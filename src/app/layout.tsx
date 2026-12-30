import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/jellykit/Providers";
import { buildAlternates } from "@/lib/seo";
import "./globals.css";

const plusJakartaSans = localFont({
  src: [
    { path: "../fonts/plus-jakarta-sans-latin.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/plus-jakarta-sans-latin-ext.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../fonts/jetbrains-mono-latin.woff2", weight: "400 600", style: "normal" },
    { path: "../fonts/jetbrains-mono-latin-ext.woff2", weight: "400 600", style: "normal" },
  ],
  variable: "--font-jetbrains",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F9FB" },
    { media: "(prefers-color-scheme: dark)", color: "#090B0E" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var raw=localStorage.getItem('drop_settings');var t=raw?JSON.parse(raw).theme:'light';if(t==='system'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}if(t!=='dark')t='light';var el=document.documentElement;el.setAttribute('data-theme',t);if(t==='dark'){el.classList.add('dark');}else{el.classList.remove('dark');}}catch(e){}})();`;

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
      className={`h-full ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
