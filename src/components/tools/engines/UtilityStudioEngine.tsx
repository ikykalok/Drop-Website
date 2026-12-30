"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import JsBarcode from "jsbarcode";
import jsQR from "jsqr";
import { Copy, Download, Pause, Play, RotateCcw } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { downloadBlob } from "../ToolDropzone";

export function UtilityStudioEngine({ tool }: { tool: ToolItem }) {
  const s = tool.slug;

  if (s === "qr-generator" || s === "wifi-qr" || s === "vcard-qr") {
    return <QrGeneratorWorkspace mode={s} />;
  }
  if (s === "qr-scanner") return <QrScannerWorkspace />;
  if (s === "barcode-generator" || s === "ean-barcode" || s === "upc-barcode") {
    return <BarcodeWorkspace mode={s} />;
  }
  if (s === "scientific-calculator-pro" || s === "scientific-calculator") {
    return <ScientificCalcWorkspace />;
  }
  if (s === "stopwatch" || s === "timer" || s === "pomodoro-timer" || s === "countdown-timer") {
    return <TimerWorkspace mode={s} />;
  }
  if (
    s.includes("interest") ||
    s.includes("loan") ||
    s.includes("emi") ||
    s.includes("mortgage") ||
    s.includes("sip") ||
    s.includes("cagr") ||
    s.includes("margin") ||
    s.includes("markup") ||
    s.includes("roi") ||
    s.includes("salary") ||
    s.includes("vat") ||
    s.includes("discount") ||
    s.includes("tip")
  ) {
    return <FinanceCalcWorkspace tool={tool} />;
  }

  return <UnitAndMathWorkspace tool={tool} />;
}

function QrGeneratorWorkspace({ mode }: { mode: string }) {
  const [tab, setTab] = useState(mode === "wifi-qr" ? "Wi-Fi" : mode === "vcard-qr" ? "Contact" : "Link");
  const [content, setContent] = useState("https://github.com/ikykalok");
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [margin, setMargin] = useState(2);
  const [size, setSize] = useState(320);
  const [svgStr, setSvgStr] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const payload = useMemo(() => {
    if (tab === "Wi-Fi" && !content.startsWith("WIFI:")) {
      return `WIFI:T:WPA;S:${content || "DROPWiFi"};P:password123;;`;
    }
    if (tab === "Contact" && !content.startsWith("BEGIN:VCARD")) {
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${content || "Ada Lovelace"}\nEND:VCARD`;
    }
    return content || "https://github.com/ikykalok";
  }, [tab, content]);

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, payload, {
        width: size,
        margin,
        errorCorrectionLevel: ecLevel,
      }).catch(() => {});
    }
    QRCode.toString(payload, {
      type: "svg",
      margin,
      errorCorrectionLevel: ecLevel,
    })
      .then(setSvgStr)
      .catch(() => {});
  }, [payload, size, margin, ecLevel]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 space-y-5">
        <div className="flex flex-wrap gap-1.5">
          {["Link", "Text", "Wi-Fi", "Email", "Phone", "SMS", "Contact"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-3 py-1 rounded-[var(--r-sm)] text-[12px] font-semibold cursor-pointer ${
                tab === t
                  ? "bg-[var(--cat)] text-[var(--ink)]"
                  : "bg-[var(--paper-2)] text-[var(--ink-2)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter URL, text, Wi-Fi SSID, or contact name…"
          className="w-full h-10 px-3.5 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] text-[13.5px]"
        />

        <div className="p-6 rounded-[var(--r)] bg-white flex items-center justify-center">
          <canvas ref={canvasRef} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--ink-3)]">
          <span>{payload.length} bytes · Error correction {ecLevel}</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                downloadBlob(new Blob([svgStr], { type: "image/svg+xml" }), "qrcode.svg")
              }
              className="h-8 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] font-semibold text-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> SVG
            </button>
            <button
              type="button"
              onClick={() =>
                canvasRef.current?.toBlob((b) => b && downloadBlob(b, "qrcode.png"))
              }
              className="h-8 px-3 rounded-[var(--r-sm)] bg-[var(--ink)] text-[var(--paper)] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> PNG
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-4">
        <div className="font-bold text-[13.5px]">QR Options</div>
        <div className="space-y-1.5">
          <div className="text-[12px] text-[var(--ink-3)]">Error correction</div>
          <div className="grid grid-cols-4 gap-1">
            {(["L", "M", "Q", "H"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setEcLevel(lvl)}
                className={`py-1.5 rounded text-[12px] font-bold border cursor-pointer ${
                  ecLevel === lvl
                    ? "bg-[var(--ink)] text-[var(--paper)]"
                    : "bg-[var(--paper-2)] text-[var(--ink-2)]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <label className="block text-[12px]">
          Quiet zone: {margin}
          <input
            type="range"
            min={0}
            max={8}
            value={margin}
            onChange={(e) => setMargin(Number(e.target.value))}
            className="w-full accent-[var(--cat)]"
          />
        </label>

        <label className="block text-[12px]">
          PNG size: {size}px
          <input
            type="range"
            min={160}
            max={640}
            step={32}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-full accent-[var(--cat)]"
          />
        </label>
      </div>
    </div>
  );
}

function QrScannerWorkspace() {
  const [decoded, setDecoded] = useState<string>("");

  const handleFile = (file: File) => {
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = img.width;
        c.height = img.height;
        const ctx = c.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, c.width, c.height);
        const res = jsQR(data.data, c.width, c.height);
        setDecoded(res ? res.data : "No QR code detected in this image.");
      } finally {
        URL.revokeObjectURL(objUrl);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      setDecoded("Could not read image file.");
    };
    img.src = objUrl;
  };

  return (
    <div className="space-y-4 max-w-[640px]">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        className="block w-full text-[13px] file:mr-4 file:py-2 file:px-4 file:rounded-[var(--r)] file:border-0 file:bg-[var(--ink)] file:text-[var(--paper)] file:font-semibold cursor-pointer"
      />
      {decoded && (
        <div className="p-4 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] font-mono text-[13px] break-all">
          {decoded}
        </div>
      )}
    </div>
  );
}

function BarcodeWorkspace({ mode }: { mode: string }) {
  const [value, setValue] = useState(
    mode === "ean-barcode" ? "5901234123457" : mode === "upc-barcode" ? "012345678905" : "DROP-2026"
  );
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    try {
      JsBarcode(svgRef.current, value || "123456", {
        format: mode === "ean-barcode" ? "EAN13" : mode === "upc-barcode" ? "UPC" : "CODE128",
        displayValue: true,
        background: "#ffffff",
        lineColor: "#161513",
      });
    } catch {
      // ignore invalid partial EAN/UPC input
    }
  }, [value, mode]);

  return (
    <div className="max-w-[560px] space-y-4">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full h-10 px-3.5 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[14px]"
      />
      <div className="p-6 rounded-[var(--r-lg)] bg-white flex justify-center">
        <svg ref={svgRef} />
      </div>
    </div>
  );
}

function ScientificCalcWorkspace() {
  const [expr, setExpr] = useState("sqrt(144) + sin(pi / 2) * 10");
  const result = useMemo(() => {
    try {
      const safe = expr
        .replace(/\bpi\b/gi, "Math.PI")
        .replace(/\be\b/gi, "Math.E")
        .replace(/\bsqrt\(/gi, "Math.sqrt(")
        .replace(/\bsin\(/gi, "Math.sin(")
        .replace(/\bcos\(/gi, "Math.cos(")
        .replace(/\btan\(/gi, "Math.tan(")
        .replace(/\blog\(/gi, "Math.log10(")
        .replace(/\bln\(/gi, "Math.log(")
        .replace(/\^/g, "**");
      if (/[^0-9+\-*/().,\sMathPIEsqrtincoalg*]/.test(safe)) return "Invalid expression";
      const val = Function(`"use strict"; return (${safe})`)();
      return String(val);
    } catch {
      return "—";
    }
  }, [expr]);

  return (
    <div className="max-w-[520px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-5 space-y-4">
      <input
        type="text"
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
        className="w-full h-11 px-3.5 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[15px]"
      />
      <div className="p-4 rounded-[var(--r)] bg-[var(--paper-2)] font-mono text-[26px] font-bold text-right">
        {result}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "(", "+"].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setExpr((e) => e + k)}
            className="h-10 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--paper-2)] hover:bg-[var(--hover)] font-mono font-semibold cursor-pointer"
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

function TimerWorkspace({ mode }: { mode: string }) {
  const initialSec = mode === "pomodoro-timer" ? 25 * 60 : mode === "stopwatch" ? 0 : 300;
  const [sec, setSec] = useState(initialSec);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSec((s) => (mode === "stopwatch" ? s + 1 : Math.max(0, s - 1)));
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode]);

  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");

  return (
    <div className="max-w-[440px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-8 text-center space-y-6">
      <div className="font-mono text-[56px] font-bold tracking-tight">
        {mm}:{ss}
      </div>
      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="h-10 px-5 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-bold inline-flex items-center gap-2 tactile cursor-pointer"
        >
          {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {running ? "Pause" : "Start"}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSec(initialSec);
          }}
          className="h-10 px-4 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--paper-2)] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </div>
  );
}

function FinanceCalcWorkspace({ tool }: { tool: ToolItem }) {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(5);

  const compound = principal * Math.pow(1 + rate / 100, years);
  const simple = principal * (1 + (rate / 100) * years);
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const emi =
    monthlyRate > 0
      ? (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      : principal / Math.max(1, months);

  return (
    <div className="max-w-[680px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 space-y-5">
      <div className="font-bold text-[15px]">{tool.name}</div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="text-[12.5px]">
          Amount / Principal
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="mt-1 w-full h-9 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono"
          />
        </label>
        <label className="text-[12.5px]">
          Annual Rate (%)
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="mt-1 w-full h-9 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono"
          />
        </label>
        <label className="text-[12.5px]">
          Duration (Years)
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="mt-1 w-full h-9 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper-2)]">
          <div className="text-[11px] text-[var(--ink-3)]">Compound Total</div>
          <div className="font-mono font-bold text-[18px]">
            {compound.toFixed(2)}
          </div>
        </div>
        <div className="p-3.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper-2)]">
          <div className="text-[11px] text-[var(--ink-3)]">Simple Total</div>
          <div className="font-mono font-bold text-[18px]">
            {simple.toFixed(2)}
          </div>
        </div>
        <div className="p-3.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper-2)]">
          <div className="text-[11px] text-[var(--ink-3)]">Monthly EMI</div>
          <div className="font-mono font-bold text-[18px]">{emi.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}

function UnitAndMathWorkspace({ tool }: { tool: ToolItem }) {
  const [val, setVal] = useState("100");
  const num = Number(val) || 0;

  const rows = useMemo(() => {
    const s = tool.slug;
    if (s === "temperature-converter") {
      return [
        ["Celsius", `${num} °C`],
        ["Fahrenheit", `${((num * 9) / 5 + 32).toFixed(2)} °F`],
        ["Kelvin", `${(num + 273.15).toFixed(2)} K`],
      ];
    }
    if (s === "weight-converter") {
      return [
        ["Kilograms", `${num} kg`],
        ["Grams", `${(num * 1000).toFixed(2)} g`],
        ["Pounds", `${(num * 2.20462).toFixed(3)} lb`],
        ["Ounces", `${(num * 35.274).toFixed(2)} oz`],
      ];
    }
    if (s === "bytes-converter") {
      return [
        ["Bytes", `${num} B`],
        ["Kilobytes (KB)", `${(num / 1000).toFixed(4)} KB`],
        ["Megabytes (MB)", `${(num / 1e6).toFixed(6)} MB`],
        ["Mebibytes (MiB)", `${(num / (1024 * 1024)).toFixed(6)} MiB`],
      ];
    }
    if (s === "number-base-converter") {
      const intVal = Math.floor(Math.abs(num));
      return [
        ["Decimal (10)", intVal.toString(10)],
        ["Binary (2)", intVal.toString(2)],
        ["Octal (8)", intVal.toString(8)],
        ["Hexadecimal (16)", intVal.toString(16).toUpperCase()],
      ];
    }
    return [
      ["Meters", `${num} m`],
      ["Kilometers", `${(num / 1000).toFixed(4)} km`],
      ["Feet", `${(num * 3.28084).toFixed(3)} ft`],
      ["Inches", `${(num * 39.3701).toFixed(2)} in`],
      ["Miles", `${(num / 1609.344).toFixed(5)} mi`],
    ];
  }, [num, tool.slug]);

  return (
    <div className="max-w-[600px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 space-y-4">
      <label className="block text-[12.5px] font-semibold">
        Input Value
        <input
          type="number"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="mt-1 w-full h-10 px-3.5 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[15px]"
        />
      </label>

      <div className="divide-y divide-[var(--line-soft)] rounded-[var(--r)] border border-[var(--edge)] overflow-hidden">
        {rows.map(([label, out]) => (
          <div
            key={label}
            className="px-4 py-3 flex items-center justify-between bg-[var(--paper-2)] text-[13px]"
          >
            <span className="text-[var(--ink-2)]">{label}</span>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold">{out}</span>
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(out)}
                className="p-1 rounded hover:bg-[var(--hover)] cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
