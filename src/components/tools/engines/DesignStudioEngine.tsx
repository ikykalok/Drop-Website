"use client";

import React, { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import { Copy, RefreshCw } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { useApp } from "@/components/jellykit/AppContext";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0");
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance([r, g, b]: [number, number, number]): number {
  const a = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

export function DesignStudioEngine({ tool }: { tool: ToolItem }) {
  const { pendingFile, setPendingFile } = useApp();
  const s = tool.slug;
  const [color1, setColor1] = useState("#8ea2ff");
  const [color2, setColor2] = useState("#f2c14e");
  const [angle, setAngle] = useState(135);
  const [blur, setBlur] = useState(24);
  const [spread, setSpread] = useState(0);
  const [radius, setRadius] = useState(16);
  const [pxVal, setPxVal] = useState(16);
  const [rootPx, setRootPx] = useState(16);
  const [svgCode, setSvgCode] = useState(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">\n  <rect x="10" y="10" width="100" height="100" rx="20" fill="#8ea2ff" />\n  <circle cx="60" cy="60" r="28" fill="#161513" />\n</svg>`
  );

  useEffect(() => {
    if (!pendingFile) return;
    const f = pendingFile;
    setPendingFile(null);
    if (f.name.toLowerCase().endsWith(".svg") || f.type === "image/svg+xml") {
      f.text().then((content) => setSvgCode(content));
    }
  }, [pendingFile, setPendingFile]);

  const contrastRatio = useMemo(() => {
    const l1 = luminance(hexToRgb(color1));
    const l2 = luminance(hexToRgb(color2));
    const bright = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return ((bright + 0.05) / (dark + 0.05)).toFixed(2);
  }, [color1, color2]);

  if (s === "svg-tools" || s === "svg-optimizer" || s === "svg-inspector") {
    const cleanSvg =
      typeof window !== "undefined" ? DOMPurify.sanitize(svgCode) : svgCode;
    const optimized = svgCode
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/\s+/g, " ")
      .replace(/>\s+</g, "><")
      .trim();

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea
          rows={13}
          value={svgCode}
          onChange={(e) => setSvgCode(e.target.value)}
          className="p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[12.5px]"
        />
        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-5 space-y-4">
          <div className="h-[220px] checker rounded-[var(--r)] border border-[var(--edge)] flex items-center justify-center">
            <div dangerouslySetInnerHTML={{ __html: cleanSvg }} />
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="text-[var(--ink-3)]">
              Original: {svgCode.length} B → Optimized: {optimized.length} B
            </span>
            <button
              type="button"
              onClick={() => setSvgCode(optimized)}
              className="px-3 py-1.5 rounded-[var(--r-sm)] bg-[var(--cat)] text-[#161513] font-semibold cursor-pointer"
            >
              Optimize SVG
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (
    s === "px-to-rem" ||
    s === "clamp-generator" ||
    s === "viewport-calculator" ||
    s === "grid-calculator" ||
    s === "golden-ratio" ||
    s === "type-scale" ||
    s === "spacing-calculator"
  ) {
    const rem = (pxVal / rootPx).toFixed(4).replace(/\.?0+$/, "");
    const vw = ((pxVal / 1440) * 100).toFixed(2);
    return (
      <div className="max-w-[680px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <label className="text-[12.5px] font-medium">
            Pixels (px)
            <input
              type="number"
              value={pxVal}
              onChange={(e) => setPxVal(Number(e.target.value) || 1)}
              className="mt-1 w-full h-10 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[14px]"
            />
          </label>
          <label className="text-[12.5px] font-medium">
            Root font-size (px)
            <input
              type="number"
              value={rootPx}
              onChange={(e) => setRootPx(Math.max(1, Number(e.target.value) || 16))}
              className="mt-1 w-full h-10 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[14px]"
            />
          </label>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            ["rem / em", `${rem}rem`],
            ["1440px vw", `${vw}vw`],
            ["8px grid", `${Math.round(pxVal / 8) * 8}px`],
            ["Golden ×1.618", `${Math.round(pxVal * 1.618)}px`],
          ].map(([lbl, val]) => (
            <div key={lbl} className="p-3 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper-2)]">
              <div className="text-[11px] text-[var(--ink-3)]">{lbl}</div>
              <div className="font-mono font-bold text-[15px]">{val}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const cssSnippet =
    s === "css-shadow" || s === "neumorphism-generator" || s === "neo-brutalism-generator"
      ? `box-shadow: 0 12px ${blur}px ${spread}px ${color1}66;\nborder-radius: ${radius}px;`
      : s === "border-radius"
      ? `border-radius: ${radius}px;`
      : `background: linear-gradient(${angle}deg, ${color1}, ${color2});`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-8 flex flex-col items-center justify-center min-h-[340px] gap-6">
        <div
          className="w-full max-w-[360px] h-[200px] border border-[var(--edge-strong)] flex items-center justify-center font-bold text-[18px]"
          style={{
            background:
              s === "contrast-checker"
                ? color2
                : `linear-gradient(${angle}deg, ${color1}, ${color2})`,
            color: s === "contrast-checker" ? color1 : "#161513",
            borderRadius: `${radius}px`,
            boxShadow: `0 12px ${blur}px ${spread}px ${color1}55`,
          }}
        >
          {s === "contrast-checker" ? `Contrast ${contrastRatio}:1` : "Jellykit Preview"}
        </div>

        <div className="w-full flex items-center justify-between gap-3 p-3 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[12px]">
          <span className="truncate">{cssSnippet}</span>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(cssSnippet)}
            className="shrink-0 inline-flex items-center gap-1 font-sans font-semibold cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" /> Copy
          </button>
        </div>
      </div>

      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-bold text-[13.5px]">Design Tokens</span>
          <button
            type="button"
            onClick={() => {
              const rand = () =>
                "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
              setColor1(rand());
              setColor2(rand());
            }}
            className="text-[12px] inline-flex items-center gap-1 text-[var(--ink-2)] hover:text-[var(--ink)] cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" /> Randomize
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="text-[12px]">
            Color 1 ({color1})
            <input
              type="color"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              className="mt-1 w-full h-9 rounded cursor-pointer"
            />
          </label>
          <label className="text-[12px]">
            Color 2 ({color2})
            <input
              type="color"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              className="mt-1 w-full h-9 rounded cursor-pointer"
            />
          </label>
        </div>

        <label className="block text-[12px]">
          Angle: {angle}°
          <input
            type="range"
            min={0}
            max={360}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full accent-[var(--cat)]"
          />
        </label>
        <label className="block text-[12px]">
          Border radius: {radius}px
          <input
            type="range"
            min={0}
            max={64}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-[var(--cat)]"
          />
        </label>
        <label className="block text-[12px]">
          Shadow blur: {blur}px
          <input
            type="range"
            min={0}
            max={64}
            value={blur}
            onChange={(e) => setBlur(Number(e.target.value))}
            className="w-full accent-[var(--cat)]"
          />
        </label>
        <label className="block text-[12px]">
          Shadow spread: {spread}px
          <input
            type="range"
            min={-16}
            max={32}
            value={spread}
            onChange={(e) => setSpread(Number(e.target.value))}
            className="w-full accent-[var(--cat)]"
          />
        </label>
      </div>
    </div>
  );
}
