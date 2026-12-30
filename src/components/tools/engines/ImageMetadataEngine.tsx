"use client";

import React, { useEffect, useRef, useState } from "react";
import exifr from "exifr";
import { Download, ShieldCheck } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { formatBytes } from "@/lib/storage";
import { ToolDropzone, downloadBlob } from "../ToolDropzone";

export function ImageMetadataEngine({ tool }: { tool: ToolItem }) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const previewUrlRef = useRef<string>("");
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const [exifData, setExifData] = useState<Record<string, unknown> | null>(null);
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  const handleFiles = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    setFile(f);
    const url = URL.createObjectURL(f);
    previewUrlRef.current = url;
    setPreviewUrl(url);

    const img = new Image();
    img.onload = () => setDims({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = url;

    try {
      const parsed = await exifr.parse(f, true);
      setExifData(parsed ?? {});
    } catch {
      setExifData({});
    }
  };

  const handleStripMetadata = async () => {
    if (!file || !previewUrl) return;
    const img = new Image();
    img.src = previewUrl;
    await new Promise<void>((res) => {
      if (img.complete) res();
      else img.onload = () => res();
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(img, 0, 0);
    const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((res) =>
      canvas.toBlob(res, mime, 0.94)
    );
    if (blob) {
      downloadBlob(blob, `clean-${file.name}`);
      setStatus("Metadata stripped via clean canvas re-encode.");
    }
  };

  if (!file) {
    return (
      <ToolDropzone
        category={tool.primaryCategory}
        accept="image/*"
        title={`Drop an image for ${tool.name}`}
        subtitle="Inspect EXIF camera tags, GPS coordinates, or strip all metadata locally."
        toolSlug={tool.slug}
        onFiles={handleFiles}
      />
    );
  }

  const entries = exifData ? Object.entries(exifData) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5">
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-4">
        <img
          src={previewUrl}
          alt={file.name}
          className="w-full max-h-[260px] object-contain rounded-[var(--r)] checker border border-[var(--edge)]"
        />
        <div className="space-y-1 text-[12.5px]">
          <div className="font-bold truncate">{file.name}</div>
          <div className="text-[var(--ink-3)]">
            {formatBytes(file.size)} · {file.type || "image"}
            {dims ? ` · ${dims.w} × ${dims.h} px` : ""}
          </div>
        </div>

        <button
          type="button"
          onClick={handleStripMetadata}
          className="w-full h-9 rounded-[var(--r)] bg-[var(--ink)] text-[var(--paper)] font-semibold text-[13px] inline-flex items-center justify-center gap-2 tactile cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download Clean Copy (No EXIF)
        </button>

        {status && (
          <div className="text-[12px] text-[var(--success)] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            {status}
          </div>
        )}
      </div>

      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--edge)] font-bold text-[13.5px] bg-[var(--paper-2)]">
          Extracted EXIF &amp; File Metadata ({entries.length} fields)
        </div>
        {entries.length === 0 ? (
          <div className="p-8 text-center text-[13px] text-[var(--ink-3)]">
            No EXIF metadata found in this image.
          </div>
        ) : (
          <div className="max-h-[480px] overflow-y-auto divide-y divide-[var(--line-soft)]">
            {entries.map(([k, v]) => (
              <div
                key={k}
                className="px-4 py-2.5 grid grid-cols-[180px_1fr] gap-3 text-[12.5px]"
              >
                <span className="font-mono text-[var(--ink-3)] truncate">{k}</span>
                <span className="font-mono text-[var(--ink)] break-all">
                  {typeof v === "object" ? JSON.stringify(v) : String(v)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
