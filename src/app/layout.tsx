import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/jellykit/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Drop — 548 Free Local-First Browser Tools",
  description:
    "Drop anything. Images, PDFs, Data, Code, Audio, Video & Files processed directly inside your browser. Zero uploads, zero sign-up.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className="h-full">
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
