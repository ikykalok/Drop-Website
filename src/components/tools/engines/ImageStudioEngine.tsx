"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import {
  Download,
  FlipHorizontal,
  FlipVertical,
  Image as ImageIcon,
  Plus,
  RotateCw,
  Sliders,
  Trash2,
} from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { formatBytes } from "@/lib/storage";
import { ToolDropzone, downloadBlob } from "../ToolDropzone";

type OutputFormat = "image/png" | "image/jpeg" | "image/webp" | "image/avif";

interface LoadedImg {
  id: string;
  file: File;
  url: string;
  width: number;
  height: number;
}

const SOCIAL_PRESETS: Record<string, [number, number]> = {
  "instagram-post-image": [1080, 1080],
  "instagram-story-image": [1080, 1920],
  "x-post-image": [1600, 900],
  "x-header-image": [1500, 500],
  "linkedin-post-image": [1200, 627],
  "linkedin-banner-image": [1584, 396],
  "youtube-thumbnail-image": [1280, 720],
  "youtube-banner-image": [2560, 1440],
  "og-image-maker": [1200, 630],
};

function getDefaultFormat(slug: string): OutputFormat {
  if (slug.endsWith("-to-jpg") || slug === "png-to-jpg") return "image/jpeg";
  if (slug.endsWith("-to-webp") || slug === "image-compress") return "image/webp";
  return "image/png";
}

export function ImageStudioEngine({ tool }: { tool: ToolItem }) {
  const [images, setImages] = useState<LoadedImg[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [format, setFormat] = useState<OutputFormat>(() =>
    getDefaultFormat(tool.slug)
  );
  const [quality, setQuality] = useState(0.85);
  const [targetW, setTargetW] = useState<number>(0);
  const [targetH, setTargetH] = useState<number>(0);
  const [lockRatio, setLockRatio] = useState(true);
  const [rotate, setRotate] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturate, setSaturate] = useState(100);
  const [blur, setBlur] = useState(0);
  const [grayscale, setGrayscale] = useState(
    tool.slug === "grayscale-image" || tool.slug === "threshold-image" ? 100 : 0
  );
  const [sepia, setSepia] = useState(tool.slug === "sepia-filter" ? 100 : 0);
  const [invert, setInvert] = useState(tool.slug === "invert-image" ? 100 : 0);
  const [hue, setHue] = useState(tool.slug === "hue-shift" ? 90 : 0);
  const [radius, setRadius] = useState(
    tool.slug === "rounded-corners" ? 32 : tool.slug === "circle-crop" ? 9999 : 0
  );
  const [padding, setPadding] = useState(
    tool.slug === "screenshot-studio" ||
      tool.slug === "browser-mockup" ||
      tool.slug === "macos-window-frame"
      ? 48
      : 0
  );
  const [bgColor, setBgColor] = useState("#7f8fd0");
  const [watermarkText, setWatermarkText] = useState(
    tool.slug === "image-watermark" ||
      tool.slug === "meme-generator" ||
      tool.slug === "add-caption" ||
      tool.slug === "add-text-to-image"
      ? "DROP Local"
      : ""
  );
  const [pixelateSize, setPixelateSize] = useState(
    tool.slug === "image-pixelate" || tool.slug === "pixel-art-maker" ? 12 : 0
  );
  const [asciiOut, setAsciiOut] = useState<string>("");
  const [palette, setPalette] = useState<string[]>([]);
  const [outputBytes, setOutputBytes] = useState<number | null>(null);
  const [processing, setProcessing] = useState(false);

  // Generator mode (placeholder-image, text-favicon, background-generator, mesh-gradient-generator)
  const [genText, setGenText] = useState("JK");
  const [genColor1, setGenColor1] = useState("#8ea2ff");
  const [genColor2, setGenColor2] = useState("#f2c14e");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageUrlsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const urls = imageUrlsRef.current;
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
      urls.clear();
    };
  }, []);

  const isGenerator =
    tool.slug === "placeholder-image" ||
    tool.slug === "text-favicon" ||
    tool.slug === "background-generator" ||
    tool.slug === "mesh-gradient-generator" ||
    tool.slug === "pattern-generator" ||
    tool.slug === "noise-texture-generator" ||
    tool.slug === "code-to-image";

  const loadFiles = useCallback(
    (files: File[]) => {
      files.forEach((file) => {
        const url = URL.createObjectURL(file);
        imageUrlsRef.current.add(url);
        const img = new Image();
        img.onload = () => {
          const preset = SOCIAL_PRESETS[tool.slug];
          const w = preset ? preset[0] : img.naturalWidth;
          const h = preset ? preset[1] : img.naturalHeight;
          setImages((prev) => {
            const next = [
              ...prev,
              {
                id: `${Date.now()}-${Math.random()}`,
                file,
                url,
                width: img.naturalWidth,
                height: img.naturalHeight,
              },
            ];
            if (prev.length === 0) {
              setTargetW(w);
              setTargetH(h);
            }
            return next;
          });
        };
        img.src = url;
      });
    },
    [tool.slug]
  );

  const activeImg = images[activeIdx];

  const renderToCanvas = useCallback(
    async (imgItem?: LoadedImg): Promise<Blob | null> => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      if (isGenerator && !imgItem) {
        const w = targetW || (tool.slug === "text-favicon" ? 256 : 1200);
        const h = targetH || (tool.slug === "text-favicon" ? 256 : 630);
        canvas.width = w;
        canvas.height = h;
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, genColor1);
        grad.addColorStop(1, genColor2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        if (tool.slug === "code-to-image") {
          ctx.fillStyle = "#161513";
          ctx.beginPath();
          ctx.roundRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76, 18);
          ctx.fill();
          ctx.fillStyle = "#e6e2da";
          ctx.font = "600 24px monospace";
          const lines = (genText || 'console.log("Hello DROP");').split("\n");
          lines.forEach((ln, idx) => {
            ctx.fillText(ln, w * 0.12, h * 0.25 + idx * 34);
          });
        } else {
          ctx.fillStyle = "#161513";
          ctx.font = `800 ${Math.round(Math.min(w, h) * 0.22)}px Inter, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(genText || `${w} × ${h}`, w / 2, h / 2);
        }

        return new Promise((res) => canvas.toBlob(res, format, quality));
      }

      if (!imgItem) return null;

      const el = new Image();
      el.src = imgItem.url;
      await new Promise<void>((res, rej) => {
        if (el.complete) res();
        else {
          el.onload = () => res();
          el.onerror = () => rej();
        }
      });

      const baseW = targetW || el.naturalWidth;
      const baseH = targetH || el.naturalHeight;
      const swapped = rotate % 180 !== 0;
      const innerW = swapped ? baseH : baseW;
      const innerH = swapped ? baseW : baseH;
      const totalW = innerW + padding * 2;
      const totalH = innerH + padding * 2;

      canvas.width = totalW;
      canvas.height = totalH;
      ctx.clearRect(0, 0, totalW, totalH);

      if (padding > 0) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, totalW, totalH);
        if (tool.slug === "macos-window-frame" || tool.slug === "browser-mockup") {
          ctx.fillStyle = "#1e1d1b";
          ctx.beginPath();
          ctx.roundRect(padding - 1, padding - 32, innerW + 2, innerH + 33, 12);
          ctx.fill();
          ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((c, idx) => {
            ctx.fillStyle = c;
            ctx.beginPath();
            ctx.arc(padding + 16 + idx * 18, padding - 16, 5, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      } else if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, totalW, totalH);
      }

      ctx.save();
      if (radius > 0) {
        const r = Math.min(radius, innerW / 2, innerH / 2);
        ctx.beginPath();
        ctx.roundRect(padding, padding, innerW, innerH, r);
        ctx.clip();
      }

      ctx.filter = [
        `brightness(${brightness}%)`,
        `contrast(${contrast}%)`,
        `saturate(${saturate}%)`,
        `grayscale(${grayscale}%)`,
        `sepia(${sepia}%)`,
        `invert(${invert}%)`,
        `hue-rotate(${hue}deg)`,
        blur > 0 ? `blur(${blur}px)` : "",
      ]
        .filter(Boolean)
        .join(" ");

      ctx.translate(totalW / 2, totalH / 2);
      ctx.rotate((rotate * Math.PI) / 180);
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);

      if (pixelateSize > 1) {
        const off = document.createElement("canvas");
        const sw = Math.max(1, Math.floor(baseW / pixelateSize));
        const sh = Math.max(1, Math.floor(baseH / pixelateSize));
        off.width = sw;
        off.height = sh;
        const octx = off.getContext("2d");
        if (octx) {
          octx.drawImage(el, 0, 0, sw, sh);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(off, -baseW / 2, -baseH / 2, baseW, baseH);
          ctx.imageSmoothingEnabled = true;
        }
      } else {
        ctx.drawImage(el, -baseW / 2, -baseH / 2, baseW, baseH);
      }
      ctx.restore();

      if (watermarkText.trim()) {
        ctx.save();
        ctx.font = `700 ${Math.max(18, Math.round(totalW * 0.04))}px Inter, sans-serif`;
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.strokeStyle = "rgba(0,0,0,0.65)";
        ctx.lineWidth = 4;
        ctx.textAlign = "center";
        const y =
          tool.slug === "meme-generator"
            ? totalH - 36
            : totalH - padding - 28;
        ctx.strokeText(watermarkText, totalW / 2, y);
        ctx.fillText(watermarkText, totalW / 2, y);
        ctx.restore();
      }

      // Extract color palette / ASCII when requested
      if (tool.slug === "color-extractor" || tool.slug === "image-palette") {
        const sample = ctx.getImageData(0, 0, Math.min(totalW, 120), Math.min(totalH, 120)).data;
        const found = new Set<string>();
        for (let i = 0; i < sample.length && found.size < 8; i += 4 * 45) {
          const hex = `#${[sample[i], sample[i + 1], sample[i + 2]]
            .map((v) => v.toString(16).padStart(2, "0"))
            .join("")}`;
          found.add(hex);
        }
        setPalette(Array.from(found));
      }

      if (tool.slug === "image-to-ascii") {
        const aw = 72;
        const ah = Math.max(16, Math.round((aw * totalH) / totalW * 0.5));
        const off = document.createElement("canvas");
        off.width = aw;
        off.height = ah;
        const octx = off.getContext("2d");
        if (octx) {
          octx.drawImage(canvas, 0, 0, aw, ah);
          const data = octx.getImageData(0, 0, aw, ah).data;
          const chars = "@%#*+=-:. ";
          let str = "";
          for (let y = 0; y < ah; y++) {
            for (let x = 0; x < aw; x++) {
              const i = (y * aw + x) * 4;
              const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
              str += chars[Math.min(chars.length - 1, Math.floor(lum * chars.length))];
            }
            str += "\n";
          }
          setAsciiOut(str);
        }
      }

      return new Promise((res) => canvas.toBlob(res, format, quality));
    },
    [
      isGenerator,
      targetW,
      targetH,
      genColor1,
      genColor2,
      genText,
      tool.slug,
      format,
      quality,
      rotate,
      padding,
      bgColor,
      radius,
      brightness,
      contrast,
      saturate,
      grayscale,
      sepia,
      invert,
      hue,
      blur,
      flipH,
      flipV,
      pixelateSize,
      watermarkText,
    ]
  );

  useEffect(() => {
    if (!activeImg && !isGenerator) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      renderToCanvas(activeImg).then((blob) => {
        if (!cancelled && blob) setOutputBytes(blob.size);
      });
    }, 60);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [activeImg, isGenerator, renderToCanvas]);

  const handleDownloadOne = async () => {
    setProcessing(true);
    try {
      const blob = await renderToCanvas(activeImg);
      if (!blob) return;
      const ext = format.split("/")[1].replace("jpeg", "jpg");
      const base = activeImg
        ? activeImg.file.name.replace(/\.[^.]+$/, "")
        : tool.slug;
      downloadBlob(blob, `${base}-drop.${ext}`);
    } finally {
      setProcessing(false);
    }
  };

  const handleDownloadAllZip = async () => {
    if (images.length === 0) return;
    setProcessing(true);
    try {
      const zip = new JSZip();
      const ext = format.split("/")[1].replace("jpeg", "jpg");
      for (const item of images) {
        const blob = await renderToCanvas(item);
        if (blob) {
          const base = item.file.name.replace(/\.[^.]+$/, "");
          zip.file(`${base}.${ext}`, blob);
        }
      }
      const out = await zip.generateAsync({ type: "blob" });
      downloadBlob(out, `${tool.slug}-batch.zip`);
    } finally {
      setProcessing(false);
    }
  };

  if (images.length === 0 && !isGenerator) {
    return (
      <ToolDropzone
        category={tool.primaryCategory}
        accept="image/*,.svg"
        multiple
        title={`Drop images for ${tool.name}`}
        subtitle="PNG, JPG, WebP, AVIF, GIF, BMP or SVG. Processed locally on your device."
        buttonLabel="Choose images"
        toolSlug={tool.slug}
        onFiles={loadFiles}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
      {/* Preview Stage */}
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[var(--edge)] flex flex-wrap items-center justify-between gap-2 bg-[var(--paper-2)]">
          <div className="flex items-center gap-2 text-[12px] text-[var(--ink-2)]">
            <ImageIcon className="w-3.5 h-3.5" />
            <span className="font-semibold">
              {activeImg ? activeImg.file.name : `${tool.name} Canvas`}
            </span>
            {activeImg && (
              <span className="text-[var(--ink-3)]">
                ({formatBytes(activeImg.file.size)} →{" "}
                {outputBytes ? formatBytes(outputBytes) : "…"})
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {!isGenerator && (
              <label className="h-7 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer">
                <Plus className="w-3.5 h-3.5" />
                Add
                <input
                  type="file"
                  accept="image/*,.svg"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    loadFiles(Array.from(e.target.files ?? []));
                    e.target.value = "";
                  }}
                />
              </label>
            )}
            <button
              type="button"
              onClick={handleDownloadOne}
              disabled={processing}
              className="h-7 px-3 rounded-[var(--r-sm)] bg-[var(--ink)] text-[var(--paper)] text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
            {images.length > 1 && (
              <button
                type="button"
                onClick={handleDownloadAllZip}
                disabled={processing}
                className="h-7 px-3 rounded-[var(--r-sm)] bg-[var(--cat)] text-[var(--ink)] text-[12px] font-semibold cursor-pointer"
              >
                ZIP ({images.length})
              </button>
            )}
          </div>
        </div>

        <div className="p-6 checker min-h-[380px] flex items-center justify-center overflow-auto">
          <canvas
            ref={canvasRef}
            className="max-w-full max-h-[520px] rounded-[4px] shadow-[var(--sh)]"
          />
        </div>

        {images.length > 1 && (
          <div className="p-2.5 border-t border-[var(--edge)] flex items-center gap-2 overflow-x-auto bg-[var(--paper-2)]">
            {images.map((im, i) => (
              <div
                key={im.id}
                className={`relative shrink-0 rounded-[6px] border p-1 flex items-center gap-2 cursor-pointer ${
                  i === activeIdx
                    ? "border-[var(--primary)] bg-[var(--surface)]"
                    : "border-[var(--edge)]"
                }`}
                onClick={() => {
                  setActiveIdx(i);
                  setTargetW(im.width);
                  setTargetH(im.height);
                }}
              >
                <img
                  src={im.url}
                  alt={im.file.name}
                  className="w-9 h-9 object-cover rounded"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    URL.revokeObjectURL(im.url);
                    imageUrlsRef.current.delete(im.url);
                    setImages((prev) => prev.filter((_, idx) => idx !== i));
                    setActiveIdx(0);
                  }}
                  className="p-0.5 text-[var(--ink-3)] hover:text-[var(--danger)]"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {palette.length > 0 && (
          <div className="p-4 border-t border-[var(--edge)] flex flex-wrap gap-2">
            {palette.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => navigator.clipboard?.writeText(hex)}
                className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--paper)] text-[12px] font-mono cursor-pointer"
              >
                <span
                  className="w-4 h-4 rounded-sm border border-black/15"
                  style={{ background: hex }}
                />
                {hex}
              </button>
            ))}
          </div>
        )}

        {asciiOut && (
          <pre className="p-4 border-t border-[var(--edge)] text-[10px] leading-[1.05] font-mono overflow-x-auto bg-[var(--field)]">
            {asciiOut}
          </pre>
        )}
      </div>

      {/* Controls Sidebar */}
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-5">
        <div className="flex items-center gap-2 font-bold text-[13.5px]">
          <Sliders className="w-4 h-4 text-[var(--ink-3)]" />
          <span>Controls</span>
        </div>

        {isGenerator && (
          <div className="space-y-2.5 pb-3 border-b border-[var(--edge)]">
            <label className="block text-[12px] font-medium text-[var(--ink-2)]">
              Text / Content
              <textarea
                rows={2}
                value={genText}
                onChange={(e) => setGenText(e.target.value)}
                className="mt-1 w-full px-2.5 py-1.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] text-[12.5px] font-mono"
              />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-[11.5px] text-[var(--ink-3)]">
                Color 1
                <input
                  type="color"
                  value={genColor1}
                  onChange={(e) => setGenColor1(e.target.value)}
                  className="mt-1 w-full h-8 rounded cursor-pointer"
                />
              </label>
              <label className="text-[11.5px] text-[var(--ink-3)]">
                Color 2
                <input
                  type="color"
                  value={genColor2}
                  onChange={(e) => setGenColor2(e.target.value)}
                  className="mt-1 w-full h-8 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>
        )}

        {/* Format & Quality */}
        <div className="space-y-2.5">
          <div className="text-[12px] font-semibold text-[var(--ink-2)]">
            Output format
          </div>
          <div className="grid grid-cols-4 gap-1">
            {(
              [
                ["image/png", "PNG"],
                ["image/jpeg", "JPG"],
                ["image/webp", "WebP"],
                ["image/avif", "AVIF"],
              ] as [OutputFormat, string][]
            ).map(([fmt, label]) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormat(fmt)}
                className={`py-1.5 rounded-[var(--r-sm)] text-[12px] font-semibold border cursor-pointer ${
                  format === fmt
                    ? "bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]"
                    : "bg-[var(--paper-2)] text-[var(--ink-2)] border-[var(--edge)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {format !== "image/png" && (
            <label className="block text-[12px] text-[var(--ink-2)]">
              Quality: {Math.round(quality * 100)}%
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-[var(--cat)]"
              />
            </label>
          )}
        </div>

        {/* Dimensions */}
        <div className="space-y-2 pt-3 border-t border-[var(--edge)]">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[var(--ink-2)]">
              Dimensions (px)
            </span>
            <label className="inline-flex items-center gap-1.5 text-[11.5px] text-[var(--ink-3)]">
              <input
                type="checkbox"
                checked={lockRatio}
                onChange={(e) => setLockRatio(e.target.checked)}
              />
              Lock ratio
            </label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={targetW || ""}
              placeholder="Width"
              onChange={(e) => {
                const w = Number(e.target.value);
                setTargetW(w);
                if (lockRatio && activeImg && w > 0) {
                  setTargetH(Math.round((w * activeImg.height) / activeImg.width));
                }
              }}
              className="h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] text-[12.5px] font-mono"
            />
            <input
              type="number"
              value={targetH || ""}
              placeholder="Height"
              onChange={(e) => {
                const h = Number(e.target.value);
                setTargetH(h);
                if (lockRatio && activeImg && h > 0) {
                  setTargetW(Math.round((h * activeImg.width) / activeImg.height));
                }
              }}
              className="h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] text-[12.5px] font-mono"
            />
          </div>
        </div>

        {/* Transform */}
        <div className="space-y-2 pt-3 border-t border-[var(--edge)]">
          <div className="text-[12px] font-semibold text-[var(--ink-2)]">
            Transform
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setRotate((r) => (r + 90) % 360)}
              className="h-8 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--paper-2)] hover:bg-[var(--hover)] text-[12px] inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" /> 90°
            </button>
            <button
              type="button"
              onClick={() => setFlipH((f) => !f)}
              className="h-8 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--paper-2)] hover:bg-[var(--hover)] text-[12px] inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <FlipHorizontal className="w-3.5 h-3.5" /> Flip H
            </button>
            <button
              type="button"
              onClick={() => setFlipV((f) => !f)}
              className="h-8 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--paper-2)] hover:bg-[var(--hover)] text-[12px] inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <FlipVertical className="w-3.5 h-3.5" /> Flip V
            </button>
          </div>
        </div>

        {/* Adjustments & Frame */}
        <div className="space-y-2.5 pt-3 border-t border-[var(--edge)] text-[12px] text-[var(--ink-2)]">
          <label className="block">
            Brightness: {brightness}%
            <input
              type="range"
              min={20}
              max={200}
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="w-full accent-[var(--cat)]"
            />
          </label>
          <label className="block">
            Contrast: {contrast}%
            <input
              type="range"
              min={20}
              max={200}
              value={contrast}
              onChange={(e) => setContrast(Number(e.target.value))}
              className="w-full accent-[var(--cat)]"
            />
          </label>
          <label className="block">
            Saturation: {saturate}%
            <input
              type="range"
              min={0}
              max={200}
              value={saturate}
              onChange={(e) => setSaturate(Number(e.target.value))}
              className="w-full accent-[var(--cat)]"
            />
          </label>
          <label className="block">
            Blur: {blur}px
            <input
              type="range"
              min={0}
              max={20}
              value={blur}
              onChange={(e) => setBlur(Number(e.target.value))}
              className="w-full accent-[var(--cat)]"
            />
          </label>
          <label className="block">
            Rounded corners: {radius}px
            <input
              type="range"
              min={0}
              max={200}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="w-full accent-[var(--cat)]"
            />
          </label>
          <label className="block">
            Frame padding: {padding}px
            <input
              type="range"
              min={0}
              max={120}
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
              className="w-full accent-[var(--cat)]"
            />
          </label>
          {padding > 0 && (
            <label className="flex items-center justify-between">
              <span>Frame color</span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-10 h-6 rounded cursor-pointer"
              />
            </label>
          )}
          <label className="block">
            Pixelate: {pixelateSize}px
            <input
              type="range"
              min={0}
              max={48}
              value={pixelateSize}
              onChange={(e) => setPixelateSize(Number(e.target.value))}
              className="w-full accent-[var(--cat)]"
            />
          </label>
          <label className="block">
            Watermark / Caption
            <input
              type="text"
              value={watermarkText}
              onChange={(e) => setWatermarkText(e.target.value)}
              placeholder="Optional text overlay…"
              className="mt-1 w-full h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] text-[12.5px]"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--edge)]">
          <button
            type="button"
            onClick={() => setGrayscale((g) => (g ? 0 : 100))}
            className="px-2 py-1 rounded text-[11px] border border-[var(--edge)] bg-[var(--paper-2)] cursor-pointer"
          >
            Grayscale
          </button>
          <button
            type="button"
            onClick={() => setSepia((s) => (s ? 0 : 100))}
            className="px-2 py-1 rounded text-[11px] border border-[var(--edge)] bg-[var(--paper-2)] cursor-pointer"
          >
            Sepia
          </button>
          <button
            type="button"
            onClick={() => setInvert((v) => (v ? 0 : 100))}
            className="px-2 py-1 rounded text-[11px] border border-[var(--edge)] bg-[var(--paper-2)] cursor-pointer"
          >
            Invert
          </button>
          <button
            type="button"
            onClick={() => setHue((h) => (h + 45) % 360)}
            className="px-2 py-1 rounded text-[11px] border border-[var(--edge)] bg-[var(--paper-2)] cursor-pointer"
          >
            Hue +45°
          </button>
        </div>
      </div>
    </div>
  );
}
