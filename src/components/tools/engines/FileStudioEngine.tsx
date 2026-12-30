"use client";

import React, { useState } from "react";
import JSZip from "jszip";
import { Archive, Copy, Download, FileIcon, Plus } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { formatBytes } from "@/lib/storage";
import { ToolDropzone, downloadBlob } from "../ToolDropzone";

interface FileAnalysis {
  file: File;
  sha256: string;
  magicHex: string;
  hexPreview: string;
}

export function FileStudioEngine({ tool }: { tool: ToolItem }) {
  const s = tool.slug;
  const isZipExtract = s === "zip-tool" || s === "zip-browser";
  const isZipCreate = s === "zip-create" || s === "batch-rename";

  const [files, setFiles] = useState<File[]>([]);
  const [analyses, setAnalyses] = useState<FileAnalysis[]>([]);
  const [zipEntries, setZipEntries] = useState<
    { name: string; dir: boolean; blob?: Blob }[]
  >([]);
  const [prefix, setPrefix] = useState("renamed-");

  const handleFiles = async (incoming: File[]) => {
    setFiles((prev) => [...prev, ...incoming]);

    if (isZipExtract && incoming[0]) {
      try {
        const zip = await JSZip.loadAsync(await incoming[0].arrayBuffer());
        const entries: { name: string; dir: boolean; blob?: Blob }[] = [];
        for (const [name, entry] of Object.entries(zip.files)) {
          if (entry.dir) {
            entries.push({ name, dir: true });
          } else {
            const blob = await entry.async("blob");
            entries.push({ name, dir: false, blob });
          }
        }
        setZipEntries(entries);
      } catch {
        setZipEntries([]);
      }
      return;
    }

    const out: FileAnalysis[] = [];
    for (const f of incoming) {
      // Read only header slice (512 B) immediately for instant magic-byte & hex preview
      const headBuf = await f.slice(0, 512).arrayBuffer();
      const slice = new Uint8Array(headBuf);
      const magicHex = Array.from(slice.slice(0, 8))
        .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
        .join(" ");
      const hexPreview = Array.from(slice.slice(0, 256))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join(" ");

      let sha256 = "Skipped (> 256 MB)";
      if (f.size <= 256 * 1024 * 1024) {
        const buf = await f.arrayBuffer();
        const digest = await crypto.subtle.digest("SHA-256", buf);
        sha256 = Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      }
      out.push({ file: f, sha256, magicHex, hexPreview });
      // Yield frame between multiple files so UI stays responsive
      if (incoming.length > 1) {
        await new Promise((r) => setTimeout(r, 0));
      }
    }
    setAnalyses((prev) => [...prev, ...out]);
  };

  const handleCreateZip = async () => {
    if (files.length === 0) return;
    const zip = new JSZip();
    files.forEach((f, idx) => {
      const name =
        s === "batch-rename" ? `${prefix}${idx + 1}-${f.name}` : f.name;
      zip.file(name, f);
    });
    const blob = await zip.generateAsync({ type: "blob" });
    downloadBlob(blob, `${tool.slug}.zip`);
  };

  if (files.length === 0) {
    return (
      <ToolDropzone
        category={tool.primaryCategory}
        accept={isZipExtract ? ".zip,application/zip" : undefined}
        multiple={!isZipExtract}
        title={`Drop ${isZipExtract ? "a ZIP archive" : "files"} for ${tool.name}`}
        subtitle="Inspect magic bytes, SHA-256 checksums, hex dumps, or pack/extract ZIPs locally."
        toolSlug={tool.slug}
        onFiles={handleFiles}
      />
    );
  }

  if (isZipExtract) {
    return (
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--edge)] bg-[var(--paper-2)] flex items-center justify-between">
          <span className="font-bold text-[13.5px] inline-flex items-center gap-2">
            <Archive className="w-4 h-4 text-[var(--cat-accent)]" />
            {files[0].name} ({zipEntries.length} entries)
          </span>
        </div>
        <div className="divide-y divide-[var(--line-soft)] max-h-[460px] overflow-y-auto">
          {zipEntries.map((entry) => (
            <div
              key={entry.name}
              className="px-4 py-2.5 flex items-center justify-between gap-3 text-[13px]"
            >
              <span className="font-mono truncate">{entry.name}</span>
              {!entry.dir && entry.blob && (
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      entry.blob!,
                      entry.name.split("/").pop() || "file"
                    )
                  }
                  className="px-2.5 py-1 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--hover)] text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3 h-3" /> Extract
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isZipCreate) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <label className="h-9 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer">
              <Plus className="w-3.5 h-3.5" /> Add files
              <input
                type="file"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(Array.from(e.target.files ?? []))}
              />
            </label>
            {s === "batch-rename" && (
              <input
                type="text"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                placeholder="Filename prefix…"
                className="h-9 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] text-[12.5px]"
              />
            )}
          </div>
          <button
            type="button"
            onClick={handleCreateZip}
            className="h-9 px-4 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-bold text-[13px] inline-flex items-center gap-2 tactile cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download ZIP ({files.length} files)
          </button>
        </div>

        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] divide-y divide-[var(--line-soft)]">
          {files.map((f, idx) => (
            <div
              key={`${f.name}-${idx}`}
              className="px-4 py-2.5 flex items-center justify-between text-[13px]"
            >
              <span className="font-medium truncate">
                {s === "batch-rename" ? `${prefix}${idx + 1}-${f.name}` : f.name}
              </span>
              <span className="text-[var(--ink-3)] font-mono text-[12px]">
                {formatBytes(f.size)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {analyses.map((a, idx) => (
        <div
          key={`${a.file.name}-${idx}`}
          className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileIcon className="w-5 h-5 text-[var(--cat-accent)]" />
              <div>
                <div className="font-bold text-[14px]">{a.file.name}</div>
                <div className="text-[12px] text-[var(--ink-3)]">
                  {formatBytes(a.file.size)} · {a.file.type || "application/octet-stream"} · Magic: {a.magicHex}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(a.sha256)}
              className="h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> Copy SHA-256
            </button>
          </div>

          <div className="p-2.5 rounded bg-[var(--field)] font-mono text-[12px] break-all">
            <span className="text-[var(--ink-3)]">SHA-256: </span>
            {a.sha256}
          </div>

          {s === "hex-viewer" && (
            <div className="p-3 rounded bg-[var(--field)] font-mono text-[11.5px] leading-relaxed text-[var(--ink-2)] max-h-[200px] overflow-y-auto">
              {a.hexPreview}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
