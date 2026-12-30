"use client";

import React, { useState } from "react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import {
  ArrowDown,
  ArrowUp,
  Download,
  FileText,
  Plus,
  RotateCw,
  Trash2,
} from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { formatBytes } from "@/lib/storage";
import { ToolDropzone, downloadBlob } from "../ToolDropzone";

interface LoadedPdf {
  id: string;
  file: File;
  pageCount: number;
  bytes: ArrayBuffer;
}

export function PdfStudioEngine({ tool }: { tool: ToolItem }) {
  const [pdfs, setPdfs] = useState<LoadedPdf[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [textInput, setTextInput] = useState(
    "# DROP Local PDF\n\nEverything in this document was generated directly inside your browser without uploading a single byte."
  );
  const [pageRange, setPageRange] = useState("1-3");
  const [watermarkText, setWatermarkText] = useState("CONFIDENTIAL");
  const [rotateDeg, setRotateDeg] = useState(90);
  const [addNumbers, setAddNumbers] = useState(
    tool.slug === "pdf-page-numbers" || tool.slug === "pdf-bates"
  );
  const [stripMeta, setStripMeta] = useState(
    tool.slug === "pdf-remove-metadata"
  );
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string>("");

  const isTextToPdf =
    tool.slug === "text-to-pdf" ||
    tool.slug === "markdown-to-pdf" ||
    tool.slug === "html-to-pdf" ||
    tool.slug === "docx-to-pdf" ||
    tool.slug === "pptx-to-pdf";

  const isImagesToPdf = tool.slug === "images-to-pdf";

  const loadPdfFiles = async (files: File[]) => {
    const loaded: LoadedPdf[] = [];
    for (const f of files) {
      try {
        const bytes = await f.arrayBuffer();
        const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
        loaded.push({
          id: `${Date.now()}-${Math.random()}`,
          file: f,
          pageCount: doc.getPageCount(),
          bytes,
        });
      } catch {
        setMessage(`Could not parse ${f.name} as a valid PDF.`);
      }
    }
    setPdfs((prev) => [...prev, ...loaded]);
  };

  const handleTextToPdf = async () => {
    setBusy(true);
    try {
      const doc = await PDFDocument.create();
      const font = await doc.embedFont(StandardFonts.Helvetica);
      let page = doc.addPage([595, 842]);
      const lines = textInput.replace(/<[^>]+>/g, "").split("\n");
      let y = 790;
      for (const line of lines) {
        if (y < 50) {
          page = doc.addPage([595, 842]);
          y = 790;
        }
        page.drawText(line.slice(0, 95), {
          x: 48,
          y,
          size: 12,
          font,
          color: rgb(0.12, 0.12, 0.12),
        });
        y -= 18;
      }
      const out = await doc.save();
      downloadBlob(
        new Blob([new Uint8Array(out)], { type: "application/pdf" }),
        `${tool.slug}.pdf`
      );
      setMessage("PDF created and downloaded.");
    } finally {
      setBusy(false);
    }
  };

  const handleImagesToPdf = async () => {
    if (images.length === 0) return;
    setBusy(true);
    try {
      const doc = await PDFDocument.create();
      for (const imgFile of images) {
        const bytes = await imgFile.arrayBuffer();
        const embedded = imgFile.type.includes("png")
          ? await doc.embedPng(bytes)
          : await doc.embedJpg(bytes);
        const page = doc.addPage([embedded.width, embedded.height]);
        page.drawImage(embedded, {
          x: 0,
          y: 0,
          width: embedded.width,
          height: embedded.height,
        });
      }
      const out = await doc.save();
      downloadBlob(
        new Blob([new Uint8Array(out)], { type: "application/pdf" }),
        "images-combined.pdf"
      );
      setMessage(`Combined ${images.length} image(s) into PDF.`);
    } catch {
      setMessage("Tip: Use PNG or JPG images for Images to PDF.");
    } finally {
      setBusy(false);
    }
  };

  const parseRange = (rangeStr: string, max: number): number[] => {
    const indices: number[] = [];
    for (const part of rangeStr.split(",")) {
      const trimmed = part.trim();
      if (trimmed.includes("-")) {
        const [a, b] = trimmed.split("-").map((n) => parseInt(n, 10));
        if (!isNaN(a) && !isNaN(b)) {
          for (let i = Math.max(1, a); i <= Math.min(max, b); i++) {
            indices.push(i - 1);
          }
        }
      } else {
        const n = parseInt(trimmed, 10);
        if (!isNaN(n) && n >= 1 && n <= max) indices.push(n - 1);
      }
    }
    return indices.length > 0
      ? indices
      : Array.from({ length: max }, (_, i) => i);
  };

  const handleExportPdf = async () => {
    if (pdfs.length === 0) return;
    setBusy(true);
    setMessage("");
    try {
      const outDoc = await PDFDocument.create();
      const font = await outDoc.embedFont(StandardFonts.HelveticaBold);

      for (const item of pdfs) {
        const src = await PDFDocument.load(item.bytes, {
          ignoreEncryption: true,
        });
        let indices = src.getPageIndices();

        if (
          tool.slug === "pdf-extract" ||
          tool.slug === "pdf-split"
        ) {
          indices = parseRange(pageRange, src.getPageCount());
        } else if (
          tool.slug === "pdf-delete-pages" ||
          tool.slug === "pdf-delete-blank"
        ) {
          const toDelete = new Set(parseRange(pageRange, src.getPageCount()));
          indices = indices.filter((i) => !toDelete.has(i));
        } else if (tool.slug === "pdf-reverse") {
          indices = [...indices].reverse();
        } else if (tool.slug === "pdf-extract-odd-even") {
          indices = indices.filter((i) => i % 2 === 0);
        }

        const copied = await outDoc.copyPages(src, indices);
        copied.forEach((p) => {
          if (tool.slug === "pdf-rotate") {
            p.setRotation(degrees((p.getRotation().angle + rotateDeg) % 360));
          }
          if (tool.slug === "pdf-margins") {
            p.scaleContent(0.88, 0.88);
            p.translateContent(36, 48);
          }
          outDoc.addPage(p);
        });
      }

      const pages = outDoc.getPages();
      pages.forEach((p, idx) => {
        const { width, height } = p.getSize();
        if (tool.slug === "pdf-watermark" && watermarkText.trim()) {
          p.drawText(watermarkText, {
            x: width * 0.2,
            y: height * 0.5,
            size: 42,
            font,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.25,
            rotate: degrees(35),
          });
        }
        if (addNumbers) {
          const label =
            tool.slug === "pdf-bates"
              ? `BATES-${String(idx + 1).padStart(6, "0")}`
              : `${idx + 1} / ${pages.length}`;
          p.drawText(label, {
            x: width / 2 - 20,
            y: 24,
            size: 10,
            font,
            color: rgb(0.25, 0.25, 0.25),
          });
        }
        if (tool.slug === "pdf-add-date") {
          p.drawText(new Date().toLocaleDateString(), {
            x: width - 110,
            y: height - 32,
            size: 10,
            font,
            color: rgb(0.25, 0.25, 0.25),
          });
        }
      });

      if (stripMeta) {
        outDoc.setTitle("");
        outDoc.setAuthor("");
        outDoc.setSubject("");
        outDoc.setCreator("");
        outDoc.setProducer("");
      }

      const bytes = await outDoc.save();
      downloadBlob(
        new Blob([new Uint8Array(bytes)], { type: "application/pdf" }),
        `${tool.slug}-output.pdf`
      );
      setMessage(`Exported ${pages.length} page(s) locally.`);
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Failed to process PDF."
      );
    } finally {
      setBusy(false);
    }
  };

  if (isTextToPdf) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-[var(--ink-2)] font-medium">
            Write or paste content to convert to PDF locally
          </span>
          <button
            type="button"
            onClick={handleTextToPdf}
            disabled={busy}
            className="h-9 px-4 rounded-[var(--r)] bg-[var(--ink)] text-[var(--paper)] font-semibold text-[13px] inline-flex items-center gap-2 tactile cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
        <textarea
          rows={14}
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          className="w-full p-4 rounded-[var(--r-lg)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[13px] outline-none"
        />
        {message && (
          <div className="text-[12.5px] text-[var(--success)]">{message}</div>
        )}
      </div>
    );
  }

  if (isImagesToPdf) {
    if (images.length === 0) {
      return (
        <ToolDropzone
          category="pdf"
          accept="image/png,image/jpeg"
          multiple
          title="Drop PNG or JPG images"
          subtitle="Combine multiple images into one multi-page PDF document."
          buttonLabel="Choose images"
          toolSlug={tool.slug}
          onFiles={setImages}
        />
      );
    }
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-[14px]">
            {images.length} image(s) queued
          </span>
          <button
            type="button"
            onClick={handleImagesToPdf}
            disabled={busy}
            className="h-9 px-4 rounded-[var(--r)] bg-[var(--ink)] text-[var(--paper)] font-semibold text-[13px] inline-flex items-center gap-2 tactile cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Create PDF
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((im, idx) => (
            <div
              key={`${im.name}-${idx}`}
              className="p-3 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] text-[12px]"
            >
              <div className="font-semibold truncate">{im.name}</div>
              <div className="text-[var(--ink-3)]">{formatBytes(im.size)}</div>
            </div>
          ))}
        </div>
        {message && (
          <div className="text-[12.5px] text-[var(--success)]">{message}</div>
        )}
      </div>
    );
  }

  if (pdfs.length === 0) {
    return (
      <ToolDropzone
        category={tool.primaryCategory}
        accept=".pdf,application/pdf"
        multiple
        title={`Drop PDFs for ${tool.name}`}
        subtitle="Drag to set order. Process pages directly in your browser."
        buttonLabel="Choose files"
        toolSlug={tool.slug}
        onFiles={loadPdfFiles}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5 items-start">
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--edge)] flex items-center justify-between bg-[var(--paper-2)]">
          <span className="font-semibold text-[13px]">
            {pdfs.length} PDF file(s) ·{" "}
            {pdfs.reduce((s, p) => s + p.pageCount, 0)} total pages
          </span>
          <label className="h-8 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer">
            <Plus className="w-3.5 h-3.5" /> Add PDFs
            <input
              type="file"
              accept=".pdf,application/pdf"
              multiple
              className="hidden"
              onChange={(e) => {
                loadPdfFiles(Array.from(e.target.files ?? []));
                e.target.value = "";
              }}
            />
          </label>
        </div>

        <div className="divide-y divide-[var(--line-soft)]">
          {pdfs.map((p, idx) => (
            <div
              key={p.id}
              className="px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-5 h-5 text-[var(--cat-accent)] shrink-0" />
                <div className="min-w-0">
                  <div className="font-semibold text-[13.5px] truncate">
                    {p.file.name}
                  </div>
                  <div className="text-[12px] text-[var(--ink-3)]">
                    {p.pageCount} pages · {formatBytes(p.file.size)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() =>
                    setPdfs((prev) => {
                      const copy = [...prev];
                      [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                      return copy;
                    })
                  }
                  className="p-1.5 rounded hover:bg-[var(--hover)] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === pdfs.length - 1}
                  onClick={() =>
                    setPdfs((prev) => {
                      const copy = [...prev];
                      [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                      return copy;
                    })
                  }
                  className="p-1.5 rounded hover:bg-[var(--hover)] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPdfs((prev) => prev.filter((x) => x.id !== p.id))
                  }
                  className="p-1.5 rounded hover:bg-[var(--hover)] text-[var(--danger)] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-4">
        <div className="font-bold text-[13.5px]">PDF Options</div>

        {(tool.slug === "pdf-split" ||
          tool.slug === "pdf-extract" ||
          tool.slug === "pdf-delete-pages" ||
          tool.slug === "pdf-delete-blank") && (
          <label className="block text-[12px] font-medium text-[var(--ink-2)]">
            Page range (e.g. 1-3, 5)
            <input
              type="text"
              value={pageRange}
              onChange={(e) => setPageRange(e.target.value)}
              className="mt-1 w-full h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[12.5px]"
            />
          </label>
        )}

        {tool.slug === "pdf-rotate" && (
          <button
            type="button"
            onClick={() => setRotateDeg((d) => (d + 90) % 360)}
            className="w-full h-9 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[12.5px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            Rotation: {rotateDeg}°
          </button>
        )}

        {tool.slug === "pdf-watermark" && (
          <label className="block text-[12px] font-medium text-[var(--ink-2)]">
            Watermark text
            <input
              type="text"
              value={watermarkText}
              onChange={(e) => setWatermarkText(e.target.value)}
              className="mt-1 w-full h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] text-[12.5px]"
            />
          </label>
        )}

        <label className="flex items-center gap-2 text-[12.5px]">
          <input
            type="checkbox"
            checked={addNumbers}
            onChange={(e) => setAddNumbers(e.target.checked)}
          />
          Add page numbers
        </label>

        <label className="flex items-center gap-2 text-[12.5px]">
          <input
            type="checkbox"
            checked={stripMeta}
            onChange={(e) => setStripMeta(e.target.checked)}
          />
          Strip PDF metadata
        </label>

        <button
          type="button"
          onClick={handleExportPdf}
          disabled={busy}
          className="w-full h-10 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-bold text-[13.5px] inline-flex items-center justify-center gap-2 tactile cursor-pointer"
        >
          <Download className="w-4 h-4" />
          {busy ? "Processing…" : "Export PDF"}
        </button>

        {message && (
          <div className="text-[12px] text-[var(--success)]">{message}</div>
        )}
      </div>
    </div>
  );
}
