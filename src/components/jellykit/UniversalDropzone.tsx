"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight, ClipboardPaste, X } from "lucide-react";
import { detectToolsForFile, type FileDetectionResult } from "@/lib/catalog";
import { localizePath } from "@/lib/i18n";
import { formatBytes } from "@/lib/storage";
import { useApp } from "./AppContext";
import { CategoryIcon } from "./CategoryIcon";

const FORMAT_CHIPS = [
  "Image",
  "PDF",
  "CSV",
  "JSON",
  "ZIP",
  "Text",
  "Audio",
  "Video",
  "SVG",
  "Font",
];

export function UniversalDropzone() {
  const { locale, t, setPendingFile, addRecentFile } = useApp();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOver, setIsOver] = useState(false);
  const [detected, setDetected] = useState<{
    file: File;
    result: FileDetectionResult;
    previewUrl?: string;
    pdfVersion?: string;
  } | null>(null);

  const clearDetected = useCallback(() => {
    setDetected((prev) => {
      if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
      return null;
    });
  }, []);

  const handleFile = useCallback(
    async (file: File) => {
      const result = detectToolsForFile(file);
      let previewUrl: string | undefined;
      let pdfVersion: string | undefined;

      if (result.isRasterImage) {
        previewUrl = URL.createObjectURL(file);
      } else if (result.formatLabel === "PDF") {
        try {
          const head = await file.slice(0, 16).text();
          const m = head.match(/%PDF-(\d\.\d)/);
          if (m) pdfVersion = `PDF ${m[1]}`;
        } catch {
          // ignore
        }
      }

      setPendingFile(file);
      setDetected((prev) => {
        if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
        return { file, result, previewUrl, pdfVersion };
      });
      await addRecentFile(file, result.primaryTool);
    },
    [setPendingFile, addRecentFile]
  );

  const openTool = useCallback(
    (slug: string) => {
      if (detected?.file) {
        setPendingFile(detected.file);
      }
      router.push(localizePath(`/tools/${slug}/`, locale));
    },
    [detected, setPendingFile, router, locale]
  );

  const handlePasteAction = useCallback(async () => {
    try {
      if (navigator.clipboard?.read) {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          for (const type of item.types) {
            if (type.startsWith("image/")) {
              const blob = await item.getType(type);
              const ext = type.split("/")[1] || "png";
              const file = new File([blob], `pasted-image.${ext}`, { type });
              await handleFile(file);
              return;
            }
          }
        }
      }
      if (navigator.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        if (text.trim()) {
          const isJson =
            text.trim().startsWith("{") || text.trim().startsWith("[");
          const file = new File(
            [text],
            isJson ? "pasted.json" : "pasted.txt",
            { type: isJson ? "application/json" : "text/plain" }
          );
          await handleFile(file);
        }
      }
    } catch {
      // Clipboard permission may be blocked; ignore silently
    }
  }, [handleFile]);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const file = e.clipboardData?.files?.[0];
      if (file) {
        e.preventDefault();
        handleFile(file);
        return;
      }
      const text = e.clipboardData?.getData("text");
      if (text && text.trim()) {
        const isJson =
          text.trim().startsWith("{") || text.trim().startsWith("[");
        const f = new File([text], isJson ? "pasted.json" : "pasted.txt", {
          type: isJson ? "application/json" : "text/plain",
        });
        handleFile(f);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [handleFile]);

  useEffect(() => {
    if (!detected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON") return;
        e.preventDefault();
        openTool(detected.result.primaryTool);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detected, openTool]);

  return (
    <section
      aria-label="Open a file"
      data-cat="text"
      data-over={isOver}
      onDragOver={(e) => {
        e.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsOver(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
      }}
      className={
        detected
          ? "rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh)] overflow-hidden"
          : "dropzone p-6 sm:p-7"
      }
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />

      {!detected ? (
        <>
          <div className="flex items-start justify-between gap-4">
            <div className="dropzone-icon w-14 h-14 rounded-[14px] bg-[var(--yellow)] border-2 border-[var(--edge-strong)] flex items-center justify-center shadow-[var(--sh-sm)]">
              <ArrowDown className="w-6 h-6 text-[#141414] stroke-[2.5]" />
            </div>

            <span className="px-2.5 py-1 rounded-full border-2 border-[var(--edge-strong)] bg-[var(--lavender)] text-[11px] font-bold text-[#141414]">
              {t.tools.universalDrop}
            </span>
          </div>

          <div className="mt-5">
            <h2 className="headline text-[26px] sm:text-[30px] text-[var(--ink)]">
              {t.homepage.dropAnything}
            </h2>
            <p className="mt-1 text-[14px] font-medium text-[var(--ink-2)]">
              {t.homepage.dropSubtitle}
            </p>
          </div>

          <div
            role="list"
            aria-label="Supported kinds"
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {FORMAT_CHIPS.map((chip) => (
              <span
                key={chip}
                role="listitem"
                className="px-2.5 py-0.5 rounded-[6px] border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[11px] font-bold text-[var(--ink)]"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="h-10 px-5 rounded-[var(--r)] bg-[var(--yellow)] text-[#141414] font-bold text-[13.5px] tactile cursor-pointer"
            >
              {t.homepage.chooseFile}
            </button>
            <button
              type="button"
              onClick={handlePasteAction}
              className="h-10 px-3.5 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-bold text-[13px] inline-flex items-center gap-2 cursor-pointer"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>{t.homepage.paste}</span>
              <span className="flex items-center gap-1" dir="ltr">
                <span className="kbd">Ctrl</span>
                <span className="kbd">V</span>
              </span>
            </button>
            <span className="local-note ms-auto">{t.homepage.nothingLeaves}</span>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 h-full md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] animate-pop-in">
          {/* Left Column: Detected File Info */}
          <div className="flex flex-col gap-3 border-b-2 border-[var(--edge)] p-5 md:border-e-2 md:border-b-0 bg-[var(--paper-2)]">
            <div className="flex items-center gap-2">
              <span className="rounded-[6px] border-2 border-[var(--edge-strong)] bg-[var(--mint)] px-2.5 py-0.5 text-[11px] font-bold text-[#141414]">
                {detected.result.badge}
              </span>
              <button
                type="button"
                onClick={clearDetected}
                aria-label="Clear and drop something else"
                className="ms-auto rounded-[8px] border-2 border-[var(--edge-strong)] bg-[var(--surface)] p-1.5 hover:bg-[var(--coral)] hover:text-[#141414] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {detected.previewUrl && (
              <img
                src={detected.previewUrl}
                alt=""
                className="checker h-40 w-full rounded-[10px] border-2 border-[var(--edge-strong)] object-cover"
              />
            )}

            <p className="truncate text-[19px] leading-tight font-black">
              {detected.file.name}
            </p>
            <p className="font-mono text-xs font-bold text-[var(--ink-2)]">
              {detected.pdfVersion ?? detected.result.formatLabel} ·{" "}
              {formatBytes(detected.file.size)}
            </p>

            <p className="local-note mt-auto pt-4">
              {t.tools.readByTabOnly}
            </p>
          </div>

          {/* Right Column: Open With Recommendations */}
          <div
            className="flex flex-col gap-2 p-4 bg-[var(--surface)]"
            role="list"
            aria-label={t.tools.openWith}
          >
            <p className="label mb-0.5 text-[var(--ink-2)]">{t.tools.openWith}</p>
            {detected.result.recommendations.map((rec, i) => {
              const isPrimary = i === 0;
              return (
                <button
                  key={`${rec.tool.slug}-${i}`}
                  type="button"
                  role="listitem"
                  data-action="true"
                  data-cat={rec.tool.primaryCategory}
                  onClick={() => openTool(rec.tool.slug)}
                  className={
                    isPrimary
                      ? "flex items-center gap-3 w-full px-3 py-2.5 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] text-[#141414] shadow-[var(--sh-sm)] text-left transition-transform hover:-translate-x-px hover:-translate-y-px cursor-pointer"
                      : "flex items-center gap-3 w-full px-3 py-2 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] text-[var(--ink)] text-left transition-all hover:bg-[var(--paper-2)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[var(--sh-sm)] cursor-pointer"
                  }
                >
                  <CategoryIcon category={rec.tool.primaryCategory} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] leading-tight font-black truncate">
                      {rec.actionLabel}
                    </div>
                    <div
                      className={
                        isPrimary
                          ? "text-xs text-[#141414]/75 font-medium truncate"
                          : "text-xs text-[var(--ink-3)] truncate"
                      }
                    >
                      {rec.tool.name}
                    </div>
                  </div>
                  {isPrimary ? (
                    <span
                      aria-label="Enter"
                      className="max-md:hidden shrink-0 px-2 py-0.5 rounded-[6px] bg-[var(--surface)] text-[var(--ink)] border-2 border-[var(--edge-strong)] font-mono text-[11px] font-bold"
                    >
                      Enter
                    </span>
                  ) : (
                    <ArrowRight className="w-4 h-4 shrink-0 opacity-80 rtl-flip" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
