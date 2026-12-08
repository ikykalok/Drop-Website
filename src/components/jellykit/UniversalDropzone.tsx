"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ClipboardPaste, Plus, X } from "lucide-react";
import { detectToolsForFile, type FileDetectionResult } from "@/lib/catalog";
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
  const { strings, setPendingFile, addRecentFile } = useApp();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOver, setIsOver] = useState(false);
  const [detected, setDetected] = useState<{
    file: File;
    result: FileDetectionResult;
  } | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      const result = detectToolsForFile(file);
      setPendingFile(file);
      setDetected({ file, result });
      await addRecentFile(file, result.primaryTool);
    },
    [setPendingFile, addRecentFile]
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

  const openTool = (slug: string) => {
    if (detected?.file) {
      setPendingFile(detected.file);
    }
    router.push(`/tools/${slug}/`);
  };

  return (
    <div
      data-cat="utilities"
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
      className="dropzone p-6 sm:p-7"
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

      <div className="flex items-start justify-between gap-4">
        <div className="dropzone-icon w-14 h-14 rounded-[12px] bg-[#161513] border border-[var(--edge-strong)] flex items-center justify-center shadow-[var(--sh)]">
          <Plus className="w-6 h-6 text-[#e6e2da]" />
        </div>

        <span className="px-2.5 py-1 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)]/70 text-[11px] font-medium text-[var(--ink-2)]">
          Universal drop
        </span>
      </div>

      {!detected ? (
        <>
          <div className="mt-5">
            <h2 className="headline text-[26px] sm:text-[28px] text-[var(--ink)]">
              {strings.dropAnything}
            </h2>
            <p className="mt-1 text-[13.5px] font-semibold text-[var(--ink-2)]">
              {strings.dropSubtitle}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {FORMAT_CHIPS.map((chip) => (
              <span
                key={chip}
                className="px-2 py-0.5 rounded-[5px] border border-[var(--edge-strong)] bg-[var(--surface)]/75 text-[11px] font-medium text-[var(--ink-2)]"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="h-10 px-4 rounded-[var(--r)] bg-[var(--ink)] text-[var(--paper)] font-semibold text-[13.5px] tactile cursor-pointer"
            >
              {strings.chooseFile}
            </button>
            <button
              type="button"
              onClick={handlePasteAction}
              className="h-10 px-3.5 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[var(--ink)] font-semibold text-[13px] inline-flex items-center gap-2 cursor-pointer"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>{strings.paste}</span>
              <span className="kbd">Ctrl</span>
              <span className="kbd">V</span>
            </button>
            <span className="local-note ml-auto">{strings.nothingLeaves}</span>
          </div>
        </>
      ) : (
        <div className="mt-4 animate-pop-in">
          <div className="flex items-center justify-between gap-2 p-3 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)]">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[var(--cat)] text-[#161513]">
                  {detected.result.kind}
                </span>
                <span className="font-semibold text-[13.5px] truncate">
                  {detected.file.name}
                </span>
              </div>
              <div className="mt-0.5 text-[12px] text-[var(--ink-3)]">
                {formatBytes(detected.file.size)} · Ready to open locally
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDetected(null)}
              aria-label="Clear selected file"
              className="p-1.5 rounded-[var(--r-sm)] text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--hover)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 text-[12px] font-semibold text-[var(--ink-2)]">
            Recommended tools for this {detected.result.kind.toLowerCase()}:
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {detected.result.suggestedTools.map((tool, i) => (
              <button
                key={tool.slug}
                type="button"
                onClick={() => openTool(tool.slug)}
                className={
                  i === 0
                    ? "h-9 px-3.5 rounded-[var(--r)] bg-[var(--ink)] text-[var(--paper)] font-semibold text-[12.5px] inline-flex items-center gap-2 tactile cursor-pointer"
                    : "h-9 px-3 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                }
              >
                <CategoryIcon category={tool.primaryCategory} size="xs" />
                <span>{tool.name}</span>
                {i === 0 && <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
