import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/jellykit/Providers";
import { buildAlternates } from "@/lib/seo";
import "./globals.css";

const dmSerifDisplay = localFont({
  src: [
    { path: "../fonts/dm-serif-display-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/dm-serif-display-latin-ext.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: [
    { path: "../fonts/space-grotesk-latin.woff2", weight: "300 700", style: "normal" },
    { path: "../fonts/space-grotesk-latin-ext.woff2", weight: "300 700", style: "normal" },
  ],
  variable: "--font-grotesk",
  display: "swap",
});

const interFont = localFont({
  src: [
    { path: "../fonts/inter-latin.woff2", weight: "300 700", style: "normal" },
    { path: "../fonts/inter-latin-ext.woff2", weight: "300 700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../fonts/jetbrains-mono-latin.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/jetbrains-mono-latin-ext.woff2", weight: "400 700", style: "normal" },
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
    { media: "(prefers-color-scheme: light)", color: "#71B7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0F" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var raw=localStorage.getItem('drop_settings');var t=raw?JSON.parse(raw).theme:'light';if(t==='system'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}if(t!=='dark')t='light';var el=document.documentElement;el.setAttribute('data-theme',t);if(t==='dark'){el.classList.add('dark','night');}else{el.classList.remove('dark','night');}}catch(e){}})();`;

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
      className={`h-full ${dmSerifDisplay.variable} ${spaceGrotesk.variable} ${interFont.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)] antialiased"
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
