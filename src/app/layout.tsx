import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/jellykit/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jellykit — 548 Free Local-First Browser Tools",
  description:
    "Images. PDFs. Data. Code. Files. All processed directly inside your browser, your files never leave this device. No sign-up, no install.",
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
    <html lang="en" data-theme="dark" suppressHydrationWarning className="h-full">
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
