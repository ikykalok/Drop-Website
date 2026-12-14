"use client";

import React, { useEffect, useRef, useState } from "react";
import { Upload } from "lucide-react";
import type { CategoryId } from "@/lib/catalog-types";
import { useApp } from "@/components/jellykit/AppContext";

export function ToolDropzone({
  category,
  accept,
  multiple = false,
  title,
  subtitle,
  buttonLabel = "Choose files",
  toolSlug,
  onFiles,
}: {
  category: CategoryId;
  accept?: string;
  multiple?: boolean;
  title: string;
  subtitle: string;
  buttonLabel?: string;
  toolSlug: string;
  onFiles: (files: File[]) => void;
}) {
  const { t, pendingFile, setPendingFile, addRecentFile } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOver, setIsOver] = useState(false);

  const handleIncoming = (fileList: File[]) => {
    if (fileList.length === 0) return;
    fileList.forEach((f) => addRecentFile(f, toolSlug));
    onFiles(fileList);
  };

  useEffect(() => {
    if (pendingFile) {
      const f = pendingFile;
      setPendingFile(null);
      onFiles([f]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const files = Array.from(e.clipboardData?.files ?? []);
      if (files.length > 0) {
        e.preventDefault();
        handleIncoming(multiple ? files : [files[0]]);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [multiple]);

  return (
    <div
      data-cat={category}
      data-over={isOver}
      onDragOver={(e) => {
        e.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsOver(false);
        const files = Array.from(e.dataTransfer.files);
        handleIncoming(multiple ? files : files.slice(0, 1));
      }}
      className="dropzone p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[280px]"
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          handleIncoming(files);
          e.target.value = "";
        }}
      />

      <div className="dropzone-icon w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2785e8]/18 to-[#b7b9ff]/28 border border-[var(--edge)] flex items-center justify-center shadow-[var(--sh-sm)] mb-5">
        <Upload className="w-6 h-6 text-[var(--accent)]" />
      </div>

      <h2 className="headline text-[24px] sm:text-[28px]">{title}</h2>
      <p className="mt-1.5 text-[13.5px] text-[var(--ink-2)] max-w-[440px]">
        {subtitle}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="h-10 px-5 rounded-full bg-gradient-to-r from-[#2785e8] to-[#56aef5] text-white font-semibold text-[13.5px] tactile-primary cursor-pointer"
        >
          {buttonLabel === "Choose files" ? t.tools.chooseFiles : buttonLabel}
        </button>
        <span className="text-[12.5px] text-[var(--ink-3)] inline-flex items-center gap-1.5">
          {t.tools.orPaste}{" "}
          <span className="inline-flex items-center gap-1" dir="ltr">
            <span className="kbd">Ctrl</span>
            <span className="kbd">V</span>
          </span>
        </span>
      </div>

      <div className="mt-5 local-note">{t.tools.filesStayOnDevice}</div>
    </div>
  );
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
