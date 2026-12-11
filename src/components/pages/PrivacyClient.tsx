"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Trash2, XCircle } from "lucide-react";
import { formatBytes, getLocalStorageEstimate } from "@/lib/storage";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell } from "@/components/jellykit/AppShell";

interface CapabilityCheck {
  name: string;
  supported: boolean;
  detail: string;
}

export default function PrivacyPage() {
  const { t, eraseAllLocalData } = useApp();
  const [usage, setUsage] = useState({ usedBytes: 0, quotaBytes: 0 });
  const [caps, setCaps] = useState<CapabilityCheck[]>([]);
  const [erased, setErased] = useState(false);

  const refresh = () => {
    getLocalStorageEstimate().then(setUsage);
  };

  useEffect(() => {
    refresh();

    const checkFormat = (mime: string): boolean => {
      try {
        const c = document.createElement("canvas");
        c.width = 2;
        c.height = 2;
        return c.toDataURL(mime).startsWith(`data:${mime}`);
      } catch {
        return false;
      }
    };

    setCaps([
      {
        name: "Web Workers",
        supported: typeof Worker !== "undefined",
        detail: "Background threads keep UI responsive",
      },
      {
        name: "OffscreenCanvas",
        supported: typeof OffscreenCanvas !== "undefined",
        detail: "Worker-capable image rendering",
      },
      {
        name: "Web Crypto",
        supported: typeof crypto !== "undefined" && Boolean(crypto.subtle),
        detail: "Hardware-accelerated AES-GCM, SHA, RSA & HMAC",
      },
      {
        name: "WebP encoding",
        supported: checkFormat("image/webp"),
        detail: "Client-side WebP compression",
      },
      {
        name: "AVIF encoding",
        supported: checkFormat("image/avif"),
        detail: "Browser native AVIF export",
      },
      {
        name: "File System Access",
        supported: "showOpenFilePicker" in window,
        detail: "Direct local file picker API",
      },
    ]);
  }, []);

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-bold">{t.settings.privacyTitle}</span>
        </div>
      }
    >
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Hero */}
        <section className="rounded-[var(--r-lg)] bg-[var(--mint)] text-[#141414] p-8 sm:p-10 border-2 border-[var(--edge-strong)] shadow-[var(--sh)] space-y-4">
          <div className="local-note !text-[#141414] font-bold">
            {t.common.brand} · {t.settings.privacyTitle}
          </div>
          <h1 className="display text-[38px] sm:text-[52px] leading-[1.02] uppercase">
            {t.settings.privacyHero1}
            <br />
            {t.settings.privacyHero2}{" "}
            <span className="inline-block px-2.5 py-0.5 rounded-[10px] border-2 border-[#141414] bg-[var(--yellow)]">
              {t.settings.privacyHeroMark}
            </span>
          </h1>
          <p className="text-[15px] text-[#141414]/85 font-medium max-w-[600px] leading-relaxed">
            Your files are processed inside this browser. Nothing is uploaded for processing. No account is required. What is stored, is stored in this browser, and you can erase it at any time.
          </p>
        </section>

        {/* Details grid */}
        <section className="divide-y-2 divide-[var(--edge)] border-y-2 border-[var(--edge)]">
          <div className="py-6 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4">
            <h2 className="font-black text-[13px] uppercase tracking-wider text-[var(--ink)]">
              What happens to your files
            </h2>
            <div className="space-y-3 text-[14px] text-[var(--ink-2)] leading-relaxed">
              <p>
                When you open a file in DROP, the browser gives this page read access to that file only. Tools read it into memory as an{" "}
                <code className="font-mono text-[12.5px] px-1.5 py-0.5 rounded border border-[var(--edge)] bg-[var(--surface)]">
                  ArrayBuffer
                </code>{" "}
                or{" "}
                <code className="font-mono text-[12.5px] px-1.5 py-0.5 rounded border border-[var(--edge)] bg-[var(--surface)]">
                  Blob
                </code>{" "}
                and process it with JavaScript, WebAssembly, Canvas and Web Workers running on your device.
              </p>
              <p>
                Results are produced as local Blobs and saved through your browser&apos;s normal download mechanism. There are no file-processing API routes and no external uploads.
              </p>
            </div>
          </div>

          <div className="py-6 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4">
            <h2 className="font-black text-[13px] uppercase tracking-wider text-[var(--ink)]">
              What the network is used for
            </h2>
            <div className="space-y-3 text-[14px] text-[var(--ink-2)] leading-relaxed">
              <p>
                The only network requests are for this application&apos;s own code and styles, from the server that hosts it, the same as any website.
              </p>
              <p>
                To prevent untrusted content from making requests on its own, SVG files are sanitized and Markdown previews strip unsafe scripts before rendering.
              </p>
            </div>
          </div>

          <div className="py-6 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4">
            <h2 className="font-black text-[13px] uppercase tracking-wider text-[var(--ink)]">
              Local browser storage
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-[14px]">
                    {formatBytes(usage.usedBytes)} used{" "}
                    {usage.quotaBytes > 0 &&
                      `of ~${formatBytes(usage.quotaBytes)} available`}
                  </div>
                  <div className="text-[12.5px] text-[var(--ink-3)]">
                    Settings, favorites, recent tool history &amp; IndexedDB file metadata
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await eraseAllLocalData();
                    refresh();
                    setErased(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--danger-soft)] text-[var(--danger)] text-[12.5px] font-bold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Erase local data
                </button>
              </div>
              {erased && (
                <div className="text-[12.5px] text-[var(--success)] font-bold">
                  Local data erased cleanly.
                </div>
              )}
            </div>
          </div>

          <div className="py-6 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4">
            <h2 className="font-black text-[13px] uppercase tracking-wider text-[var(--ink)]">
              Browser capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {caps.map((cap) => (
                <div
                  key={cap.name}
                  className="p-3.5 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] flex items-start gap-2.5"
                >
                  {cap.supported ? (
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[var(--ink-4)] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="text-[13px] font-bold">{cap.name}</div>
                    <div className="text-[11.5px] text-[var(--ink-3)]">
                      {cap.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
