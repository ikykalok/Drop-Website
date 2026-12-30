"use client";

import React, { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Copy, Download, FileText } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { formatBytes } from "@/lib/storage";
import { ToolDropzone, downloadBlob } from "../ToolDropzone";

export function PdfInspectorEngine({ tool }: { tool: ToolItem }) {
  const [file, setFile] = useState<File | null>(null);
  const [info, setInfo] = useState<{
    pages: number;
    title: string;
    author: string;
    creator: string;
    dimensions: string[];
    rawText: string;
  } | null>(null);
  const [renderedImages, setRenderedImages] = useState<string[]>([]);
  const renderedUrlsRef = useRef<string[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    return () => {
      renderedUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const handleFiles = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    renderedUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    renderedUrlsRef.current = [];
    setFile(f);
    setBusy(true);
    setRenderedImages([]);

    try {
      const buf = await f.arrayBuffer();
      const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
      const dims = doc.getPages().map((p, idx) => {
        const { width, height } = p.getSize();
        return `Page ${idx + 1}: ${Math.round(width)} × ${Math.round(height)} pt`;
      });

      let extractedText = "";
      const thumbs: string[] = [];

      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
        const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buf) });
        const pdf = await loadingTask.promise;
        const maxPages = Math.min(pdf.numPages, 10);

        for (let i = 1; i <= maxPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageStr = textContent.items
            .map((it) => ("str" in it ? it.str : ""))
            .join(" ");
          extractedText += `--- Page ${i} ---\n${pageStr}\n\n`;

          const viewport = page.getViewport({ scale: 1.2 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            await page.render({ canvasContext: ctx, viewport, canvas }).promise;
            const blob = await new Promise<Blob | null>((res) =>
              canvas.toBlob(res, "image/png")
            );
            if (blob) {
              const objUrl = URL.createObjectURL(blob);
              renderedUrlsRef.current.push(objUrl);
              thumbs.push(objUrl);
            }
          }
          // Yield to main thread between pages so UI stays 60fps
          await new Promise((r) => setTimeout(r, 0));
        }
      } catch {
        extractedText = `Loaded ${doc.getPageCount()} pages via pdf-lib.`;
      }

      setRenderedImages(thumbs);
      setInfo({
        pages: doc.getPageCount(),
        title: doc.getTitle() || "—",
        author: doc.getAuthor() || "—",
        creator: doc.getCreator() || "—",
        dimensions: dims,
        rawText: extractedText.trim(),
      });
    } finally {
      setBusy(false);
    }
  };

  const handleCompressReSave = async () => {
    if (!file) return;
    const buf = await file.arrayBuffer();
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const out = await doc.save({ useObjectStreams: true });
    downloadBlob(
      new Blob([new Uint8Array(out)], { type: "application/pdf" }),
      `optimized-${file.name}`
    );
  };

  if (!file) {
    return (
      <ToolDropzone
        category={tool.primaryCategory}
        accept=".pdf,application/pdf"
        title={`Drop a PDF for ${tool.name}`}
        subtitle="Inspect pages, extract text, render pages as PNG/JPG, or optimize locally."
        toolSlug={tool.slug}
        onFiles={handleFiles}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-[var(--cat-accent)]" />
          <div>
            <div className="font-bold text-[14px]">{file.name}</div>
            <div className="text-[12px] text-[var(--ink-3)]">
              {formatBytes(file.size)} · {info ? `${info.pages} pages` : "Loading…"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCompressReSave}
            className="h-9 px-3.5 rounded-[var(--r-sm)] bg-[var(--ink)] text-[var(--paper)] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Save Optimized PDF
          </button>
          {info?.rawText && (
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(info.rawText)}
              className="h-9 px-3.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy Text
            </button>
          )}
        </div>
      </div>

      {busy && (
        <div className="p-6 text-center text-[13px] text-[var(--ink-3)]">
          Inspecting PDF locally…
        </div>
      )}

      {info && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-3">
            <div className="font-bold text-[13.5px]">Metadata &amp; Dimensions</div>
            <div className="text-[12.5px] space-y-1.5">
              <div>
                <span className="text-[var(--ink-3)]">Title:</span> {info.title}
              </div>
              <div>
                <span className="text-[var(--ink-3)]">Author:</span> {info.author}
              </div>
              <div>
                <span className="text-[var(--ink-3)]">Creator:</span> {info.creator}
              </div>
            </div>
            <div className="max-h-[180px] overflow-y-auto text-[12px] font-mono text-[var(--ink-2)] space-y-1 pt-2 border-t border-[var(--edge)]">
              {info.dimensions.map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-2">
            <div className="font-bold text-[13.5px]">
              Extracted Text (
              {info.rawText.split(/\s+/).filter(Boolean).length} words)
            </div>
            <textarea
              readOnly
              rows={9}
              value={info.rawText}
              className="w-full p-3 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[12px]"
            />
          </div>
        </div>
      )}

      {renderedImages.length > 0 && (
        <div className="space-y-3">
          <div className="font-bold text-[14px]">
            Rendered Pages ({renderedImages.length})
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {renderedImages.map((src, i) => (
              <div
                key={i}
                className="rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] p-3 space-y-2"
              >
                <img
                  src={src}
                  alt={`Page ${i + 1}`}
                  className="w-full rounded border border-[var(--edge)]"
                />
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-mono text-[var(--ink-3)]">
                    Page {i + 1}
                  </span>
                  <a
                    href={src}
                    download={`page-${i + 1}.png`}
                    className="font-semibold underline"
                  >
                    Download PNG
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
