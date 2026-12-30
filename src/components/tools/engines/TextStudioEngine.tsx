"use client";

import React, { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import { marked } from "marked";
import { Copy, Download } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { useApp } from "@/components/jellykit/AppContext";
import { downloadBlob } from "../ToolDropzone";

function toWords(str: string): string[] {
  return str
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
}

const SAMPLE_MD = `# DROP Markdown Editor

Write **Markdown** on the left, see sanitized HTML on the right.

- 100% local in this browser
- No uploads, no tracking
- Export as HTML or Markdown

\`\`\`ts
const local = true;
\`\`\`
`;

export function TextStudioEngine({ tool }: { tool: ToolItem }) {
  const { pendingFile, setPendingFile } = useApp();
  const s = tool.slug;
  const isMarkdown =
    s.startsWith("markdown-") || s === "latex-editor" || s === "html-to-markdown";

  const [text, setText] = useState(() =>
    isMarkdown
      ? SAMPLE_MD
      : "DROP runs 548 local tools directly in your browser.\nContact Kanufreefire07@gmail.com or #localfirst @ikykAlok.\nDROP runs 548 local tools directly in your browser."
  );
  const [loadedFileName, setLoadedFileName] = useState<string | null>(null);
  const [findStr, setFindStr] = useState("DROP");
  const [replaceStr, setReplaceStr] = useState("DROP Local");
  const [caseMode, setCaseMode] = useState(s);

  useEffect(() => {
    if (!pendingFile) return;
    const f = pendingFile;
    setPendingFile(null);
    f.text().then((content) => {
      setText(content);
      setLoadedFileName(f.name);
    });
  }, [pendingFile, setPendingFile]);

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const lines = text.split("\n").length;
    const sentences = text.split(/[.!?]+/).filter((x) => x.trim()).length;
    const paragraphs = text.split(/\n\s*\n/).filter((x) => x.trim()).length;
    const readingMin = Math.max(1, Math.ceil(words / 200));
    return { words, chars, charsNoSpaces, lines, sentences, paragraphs, readingMin };
  }, [text]);

  const sanitizedHtml = useMemo(() => {
    if (!isMarkdown) return "";
    const raw = marked.parse(text, { async: false }) as string;
    if (typeof window === "undefined") return raw;
    return DOMPurify.sanitize(raw);
  }, [text, isMarkdown]);

  const transformedText = useMemo(() => {
    if (s === "remove-duplicate-lines") {
      return Array.from(new Set(text.split("\n"))).join("\n");
    }
    if (s === "sort-lines") {
      return text.split("\n").sort((a, b) => a.localeCompare(b)).join("\n");
    }
    if (s === "reverse-lines") {
      return text.split("\n").reverse().join("\n");
    }
    if (s === "shuffle-lines") {
      const lines = text.split("\n");
      for (let i = lines.length - 1; i > 0; i--) {
        const j = (i * 7 + lines[i].length * 13 + text.length) % (i + 1);
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
      return lines.join("\n");
    }
    if (s === "remove-empty-lines") {
      return text.split("\n").filter((l) => l.trim().length > 0).join("\n");
    }
    if (s === "trim-whitespace") {
      return text.split("\n").map((l) => l.trim()).join("\n");
    }
    if (s === "remove-extra-spaces" || s === "text-cleaner") {
      return text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    }
    if (s === "strip-html-tags") {
      return text.replace(/<[^>]*>/g, "");
    }
    if (s === "extract-urls") {
      return (text.match(/https?:\/\/[^\s]+/g) ?? []).join("\n");
    }
    if (s === "extract-emails") {
      return (text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) ?? []).join("\n");
    }
    if (s === "extract-hashtags") {
      return (text.match(/#[A-Za-z0-9_]+/g) ?? []).join("\n");
    }
    if (s === "extract-mentions") {
      return (text.match(/@[A-Za-z0-9_]+/g) ?? []).join("\n");
    }
    if (s === "extract-numbers") {
      return (text.match(/-?\d+(\.\d+)?/g) ?? []).join("\n");
    }
    if (s === "text-redactor") {
      return text
        .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL REDACTED]")
        .replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, "[CARD REDACTED]")
        .replace(/\+?\d[\d -]{8,}\d/g, "[PHONE REDACTED]");
    }
    if (s === "find-replace") {
      return findStr ? text.split(findStr).join(replaceStr) : text;
    }
    if (s === "line-numbers") {
      return text
        .split("\n")
        .map((l, i) => `${String(i + 1).padStart(3, " ")}  ${l}`)
        .join("\n");
    }
    if (s === "whitespace-visualizer") {
      return text.replace(/ /g, "·").replace(/\t/g, "→   ");
    }
    if (s === "thread-splitter") {
      const words = text.split(/\s+/);
      const chunks: string[] = [];
      let cur = "";
      for (const w of words) {
        if ((cur + " " + w).length > 265) {
          chunks.push(cur.trim());
          cur = w;
        } else {
          cur += " " + w;
        }
      }
      if (cur.trim()) chunks.push(cur.trim());
      return chunks.map((c, i) => `${i + 1}/${chunks.length}\n${c}`).join("\n\n");
    }
    if (s === "lorem-ipsum") {
      return Array.from({ length: 4 })
        .map(
          () =>
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."
        )
        .join("\n\n");
    }

    const words = toWords(text);
    switch (caseMode) {
      case "camel-case":
        return words
          .map((w, i) =>
            i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()
          )
          .join("");
      case "pascal-case":
        return words
          .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
          .join("");
      case "snake-case":
        return words.map((w) => w.toLowerCase()).join("_");
      case "kebab-case":
      case "slug-generator":
        return words.map((w) => w.toLowerCase()).join("-");
      case "constant-case":
        return words.map((w) => w.toUpperCase()).join("_");
      case "dot-case":
        return words.map((w) => w.toLowerCase()).join(".");
      case "path-case":
        return words.map((w) => w.toLowerCase()).join("/");
      case "lowercase":
        return text.toLowerCase();
      case "uppercase":
        return text.toUpperCase();
      case "title-case":
        return text.replace(/\b\w/g, (c) => c.toUpperCase());
      case "sentence-case":
        return text
          .toLowerCase()
          .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
      default:
        return text;
    }
  }, [text, s, caseMode, findStr, replaceStr]);

  if (isMarkdown) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[12.5px] text-[var(--ink-3)]">
            {loadedFileName && (
              <span className="font-mono font-semibold text-[var(--ink)] mr-2">
                {loadedFileName} ·
              </span>
            )}
            {stats.words} words · {stats.readingMin} min read
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(sanitizedHtml)}
              className="h-8 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> Copy HTML
            </button>
            <button
              type="button"
              onClick={() =>
                downloadBlob(new Blob([text], { type: "text/markdown" }), "document.md")
              }
              className="h-8 px-3 rounded-[var(--r-sm)] bg-[var(--ink)] text-[var(--paper)] text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export .md
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <textarea
            rows={16}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[13px] outline-none"
          />
          <div
            className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] md-preview text-[14px] overflow-auto max-h-[420px]"
            dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Live Stats Strip */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
        {[
          ["Words", stats.words],
          ["Characters", stats.chars],
          ["No spaces", stats.charsNoSpaces],
          ["Lines", stats.lines],
          ["Sentences", stats.sentences],
          ["Read time", `${stats.readingMin}m`],
        ].map(([label, val]) => (
          <div
            key={String(label)}
            className="p-3 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)]"
          >
            <div className="text-[11px] text-[var(--ink-3)]">{label}</div>
            <div className="font-mono font-bold text-[18px]">{val}</div>
          </div>
        ))}
      </div>

      {s === "find-replace" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={findStr}
            onChange={(e) => setFindStr(e.target.value)}
            placeholder="Find…"
            className="h-9 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] text-[13px]"
          />
          <input
            type="text"
            value={replaceStr}
            onChange={(e) => setReplaceStr(e.target.value)}
            placeholder="Replace with…"
            className="h-9 px-3 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] text-[13px]"
          />
        </div>
      )}

      {(s === "case-converter" || s.endsWith("-case") || s === "lowercase" || s === "uppercase") && (
        <div className="flex flex-wrap gap-1.5">
          {[
            "camel-case",
            "pascal-case",
            "snake-case",
            "kebab-case",
            "constant-case",
            "title-case",
            "sentence-case",
            "lowercase",
            "uppercase",
          ].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setCaseMode(m)}
              className={`px-2.5 py-1 rounded-[var(--r-sm)] text-[12px] font-medium border cursor-pointer ${
                caseMode === m
                  ? "bg-[var(--cat)] text-[var(--ink)] border-black/15 font-semibold"
                  : "bg-[var(--surface)] border-[var(--edge)] text-[var(--ink-2)]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea
          rows={11}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[13px] outline-none"
        />
        <div className="relative">
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(transformedText)}
            className="absolute right-3 top-3 h-7 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <Copy className="w-3 h-3" /> Copy
          </button>
          <textarea
            readOnly
            rows={11}
            value={transformedText}
            className="w-full p-4 pe-20 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] font-mono text-[13px] outline-none"
          />
        </div>
      </div>
    </div>
  );
}
