"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight, ClipboardPaste, X } from "lucide-react";
import { detectToolsForFile, type FileDetectionResult } from "@/lib/catalog";
import { localizePath } from "@/lib/i18n";
import { formatBytes } from "@/lib/storage";
import { useApp } from "./AppContext";
import { ToolIcon } from "./ToolIcon";
import { VenomButton } from "@/components/ui/venom-button";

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

export function UniversalDropzone({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { locale, t, setPendingFile, addRecentFile } = useApp();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef<string | undefined>(undefined);
  const [isOver, setIsOver] = useState(false);
  const [detected, setDetected] = useState<{
    file: File;
    result: FileDetectionResult;
    previewUrl?: string;
    pdfVersion?: string;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const clearDetected = useCallback(() => {
    setDetected((prev) => {
      if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
      previewUrlRef.current = undefined;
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
        previewUrlRef.current = previewUrl;
        return { file, result, previewUrl, pdfVersion };
      });
      void addRecentFile(file, result.primaryTool);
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
      if (typeof window !== "undefined") {
        const heroInView = (window.scrollY || 0) < window.innerHeight * 0.45;
        if (compact && !heroInView) return;
        if (!compact && heroInView && document.querySelector(".zk-hero")) return;
      }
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
  }, [handleFile, compact]);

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
      data-cat="files"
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
          ? "nb-card shadow-[var(--sh-lg)] overflow-hidden"
          : `dropzone ${compact ? "p-5" : "p-6"} overflow-visible`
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
          <div className="flex items-center justify-between gap-3">
            <div className="dropzone-icon w-10 h-10 rounded-[10px] bg-[var(--surface-2)] border border-[var(--edge)] flex items-center justify-center text-[var(--primary)]">
              <ArrowDown className="w-4 h-4 stroke-[1.75]" />
            </div>

            <span className="px-2.5 py-1 rounded-[6px] border border-[var(--edge)] bg-[var(--surface-2)] text-[var(--ink-2)] font-mono text-[11px] font-medium">
              {t.tools.universalDrop}
            </span>
          </div>

          <div className="mt-4">
            <h2 className="display-editorial text-[26px] sm:text-[30px] text-[var(--ink)]">
              {t.homepage.dropAnything}
            </h2>
            <p className="mt-1 text-[13.5px] text-[var(--ink-2)]">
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
                className="px-2.5 py-0.5 rounded-full border border-[var(--edge)] bg-[var(--surface-2)] font-mono text-[11px] font-medium text-[var(--ink-2)]"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 overflow-visible">
            <VenomButton
              label={t.homepage.chooseFile}
              onClick={() => inputRef.current?.click()}
              cursor="native"
              sense={240}
              reach={125}
              release={195}
              inline
            />
            <button
              type="button"
              onClick={handlePasteAction}
              className="h-10 px-4 rounded-full btn-editorial-secondary text-[13px] inline-flex items-center gap-2 cursor-pointer shrink-0"
            >
              <ClipboardPaste className="w-4 h-4 text-[var(--ink-2)]" strokeWidth={1.75} />
              <span>{t.homepage.paste}</span>
              <span className="flex items-center gap-1" dir="ltr">
                <span className="kbd">Ctrl</span>
                <span className="kbd">V</span>
              </span>
            </button>
          </div>

          <div className="mt-5 pt-3.5 border-t border-[var(--line-soft)] flex items-center justify-between">
            <span className="local-note">{t.homepage.nothingLeaves}</span>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 h-full md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] animate-pop-in">
          {/* Left Column: Detected File Info */}
          <div className="flex flex-col gap-3 border-b border-[var(--edge)] p-5 md:border-e md:border-b-0 bg-[var(--surface-2)]">
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-[var(--primary)]/35 bg-[var(--primary)]/12 px-2.5 py-0.5 text-[11px] font-mono font-medium text-[var(--primary)]">
                {detected.result.badge}
              </span>
              <button
                type="button"
                onClick={clearDetected}
                aria-label="Clear and drop something else"
                className="ms-auto rounded-full border border-[var(--edge)] bg-[var(--surface)] p-1.5 hover:bg-[var(--danger-soft)] hover:text-[var(--danger)] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {detected.previewUrl && (
              <img
                src={detected.previewUrl}
                alt=""
                className="checker h-40 w-full rounded-[14px] border border-[var(--edge)] object-cover"
              />
            )}

            <p className="truncate text-[17px] leading-tight font-semibold text-[var(--ink)]">
              <bdi>{detected.file.name}</bdi>
            </p>
            <p className="font-mono text-xs text-[var(--ink-3)] tabular-nums">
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
            <p className="label mb-0.5 text-[var(--ink-3)]">{t.tools.openWith}</p>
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
                      ? "flex items-center gap-3 w-full px-3.5 py-2.5 rounded-[14px] bg-[var(--primary)] text-[var(--accent-fg)] text-start transition-opacity hover:opacity-92 cursor-pointer"
                      : "flex items-center gap-3 w-full px-3.5 py-2 rounded-[14px] border border-[var(--edge)] bg-[var(--surface-2)] text-[var(--ink)] text-start transition-colors hover:bg-[var(--surface-3)] hover:border-[var(--edge-strong)] cursor-pointer"
                  }
                >
                  <ToolIcon
                    slug={rec.tool.slug}
                    category={rec.tool.primaryCategory}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] leading-tight font-medium truncate">
                      {rec.actionLabel}
                    </div>
                    <div
                      className={
                        isPrimary
                          ? "text-xs opacity-80 font-normal truncate"
                          : "text-xs text-[var(--ink-3)] truncate"
                      }
                    >
                      {rec.tool.name}
                    </div>
                  </div>
                  {isPrimary ? (
                    <span
                      aria-label="Enter"
                      className="max-md:hidden shrink-0 px-2 py-0.5 rounded-[6px] bg-black/15 dark:bg-black/20 font-mono text-[11px] font-medium"
                    >
                      Enter
                    </span>
                  ) : (
                    <ArrowRight className="w-4 h-4 shrink-0 opacity-60 rtl-flip" />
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
