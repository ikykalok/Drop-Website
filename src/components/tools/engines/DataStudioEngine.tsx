"use client";

import React, { useEffect, useMemo, useState } from "react";
import * as yaml from "js-yaml";
import Papa from "papaparse";
import { CheckCircle2, Copy, Download, FileCode2, FolderOpen, Sparkles, XCircle } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { useApp } from "@/components/jellykit/AppContext";
import { downloadBlob } from "../ToolDropzone";

const SAMPLE_JSON = `{
  "project": "Jellykit",
  "version": 1.2,
  "local": true,
  "tags": ["privacy", "offline", "tools"],
  "owner": { "name": "Ada Lovelace", "email": "ada@example.com" },
  "items": [
    { "id": 1, "name": "Photo Editor", "category": "create", "rating": 4.8 },
    { "id": 2, "name": "PDF Studio", "category": "documents", "rating": 4.6 },
    { "id": 3, "name": "CSV Studio", "category": "data", "rating": 4.9 }
  ]
}`;

const SAMPLE_CSV = `id,name,category,rating,city
1,Photo Editor,images,4.8,London
2,PDF Studio,pdf,4.6,Tokyo
3,CSV Studio,data,4.9,Berlin
4,JSON Formatter,developer,4.7,Toronto
5,Audio Trimmer,media,4.5,Paris`;

const SAMPLE_SQL = `SELECT u.id, u.name, COUNT(o.id) AS total_orders FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE u.active = 1 GROUP BY u.id ORDER BY total_orders DESC;`;

function flattenObject(
  obj: Record<string, unknown>,
  prefix = ""
): Record<string, unknown> {
  const res: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      Object.assign(res, flattenObject(v as Record<string, unknown>, key));
    } else {
      res[key] = v;
    }
  }
  return res;
}

function jsonToTs(obj: unknown, name = "Root"): string {
  if (Array.isArray(obj)) {
    return obj.length > 0 ? jsonToTs(obj[0], name) : `export type ${name} = unknown[];`;
  }
  if (obj && typeof obj === "object") {
    const lines = [`export interface ${name} {`];
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      const t =
        v === null
          ? "null"
          : Array.isArray(v)
          ? "unknown[]"
          : typeof v === "object"
          ? "Record<string, unknown>"
          : typeof v;
      lines.push(`  ${k}: ${t};`);
    }
    lines.push("}");
    return lines.join("\n");
  }
  return `export type ${name} = ${typeof obj};`;
}

export function DataStudioEngine({ tool }: { tool: ToolItem }) {
  const { pendingFile, setPendingFile } = useApp();
  const isCsvTool =
    tool.slug.startsWith("csv-") ||
    tool.slug === "tsv-to-csv" ||
    tool.slug === "mock-csv";
  const isSqlTool = tool.slug.startsWith("sql-");
  const isYamlTool = tool.slug.startsWith("yaml-");
  const isXmlTool = tool.slug.startsWith("xml-");

  const [tab, setTab] = useState<"raw" | "tree" | "table" | "schema" | "yaml" | "csv">(
    isCsvTool ? "table" : isYamlTool ? "yaml" : "raw"
  );
  const [input, setInput] = useState(() => {
    if (isCsvTool) return SAMPLE_CSV;
    if (isSqlTool) return SAMPLE_SQL;
    if (isYamlTool) return "project: Jellykit\nlocal: true\ntools: 548\n";
    if (isXmlTool) return `<jellykit><tool name="XML Formatter" local="true" /></jellykit>`;
    return SAMPLE_JSON;
  });

  useEffect(() => {
    if (!pendingFile) return;
    const f = pendingFile;
    setPendingFile(null);
    f.text().then((content) => {
      setInput(content);
      const lower = f.name.toLowerCase();
      if (lower.endsWith(".csv") || lower.endsWith(".tsv")) setTab("table");
      else if (lower.endsWith(".yaml") || lower.endsWith(".yml")) setTab("yaml");
      else setTab("raw");
    });
  }, [pendingFile, setPendingFile]);
  const [indent, setIndent] = useState<2 | 4 | "\t">(2);
  const [sortKeys, setSortKeys] = useState(false);
  const [copied, setCopied] = useState(false);

  const parsedJson = useMemo(() => {
    if (isCsvTool) {
      const res = Papa.parse<Record<string, string>>(input, {
        header: true,
        skipEmptyLines: true,
      });
      return { ok: true as const, value: res.data, error: null };
    }
    if (isYamlTool) {
      try {
        const v = yaml.load(input);
        return { ok: true as const, value: v, error: null };
      } catch (e) {
        return { ok: false as const, value: null, error: (e as Error).message };
      }
    }
    if (isSqlTool || isXmlTool) {
      return { ok: true as const, value: input, error: null };
    }
    try {
      const v = JSON.parse(input);
      return { ok: true as const, value: v, error: null };
    } catch (e) {
      return { ok: false as const, value: null, error: (e as Error).message };
    }
  }, [input, isCsvTool, isYamlTool, isSqlTool, isXmlTool]);

  const sortRec = (val: unknown): unknown => {
    if (Array.isArray(val)) return val.map(sortRec);
    if (val && typeof val === "object") {
      return Object.keys(val as Record<string, unknown>)
        .sort()
        .reduce<Record<string, unknown>>((acc, k) => {
          acc[k] = sortRec((val as Record<string, unknown>)[k]);
          return acc;
        }, {});
    }
    return val;
  };

  const beautify = () => {
    if (isSqlTool) {
      setInput(
        input
          .replace(/\b(SELECT|FROM|LEFT JOIN|RIGHT JOIN|INNER JOIN|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT)\b/gi, "\n$1")
          .trim()
      );
      return;
    }
    if (!parsedJson.ok) return;
    if (isYamlTool) {
      setInput(yaml.dump(parsedJson.value));
      return;
    }
    const val = sortKeys ? sortRec(parsedJson.value) : parsedJson.value;
    setInput(JSON.stringify(val, null, indent));
  };

  const minify = () => {
    if (isSqlTool) {
      setInput(input.replace(/\s+/g, " ").trim());
      return;
    }
    if (!parsedJson.ok) return;
    setInput(JSON.stringify(parsedJson.value));
  };

  const convertedOutput = useMemo(() => {
    if (!parsedJson.ok) return "";
    const val = parsedJson.value;
    if (tab === "yaml") {
      try {
        return yaml.dump(val);
      } catch {
        return "";
      }
    }
    if (tab === "csv") {
      const arr = Array.isArray(val)
        ? val
        : typeof val === "object" && val !== null && "items" in val && Array.isArray((val as { items: unknown[] }).items)
        ? (val as { items: unknown[] }).items
        : [val];
      return Papa.unparse(
        arr.map((row) =>
          row && typeof row === "object"
            ? flattenObject(row as Record<string, unknown>)
            : { value: row }
        )
      );
    }
    if (tab === "schema") {
      if (tool.slug === "json-to-typescript") {
        return jsonToTs(val);
      }
      return JSON.stringify(
        {
          $schema: "https://json-schema.org/draft/2020-12/schema",
          type: Array.isArray(val) ? "array" : typeof val,
          properties:
            val && typeof val === "object" && !Array.isArray(val)
              ? Object.fromEntries(
                  Object.entries(val as Record<string, unknown>).map(([k, v]) => [
                    k,
                    { type: Array.isArray(v) ? "array" : typeof v },
                  ])
                )
              : undefined,
        },
        null,
        2
      );
    }
    return input;
  }, [parsedJson, tab, input, tool.slug]);

  const tableRows = useMemo(() => {
    if (!parsedJson.ok) return [];
    const val = parsedJson.value;
    if (Array.isArray(val)) return val as Record<string, unknown>[];
    if (val && typeof val === "object" && "items" in val && Array.isArray((val as { items: unknown[] }).items)) {
      return (val as { items: Record<string, unknown>[] }).items;
    }
    return [];
  }, [parsedJson]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(convertedOutput || input);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-start">
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] overflow-hidden">
        {/* Top bar */}
        <div className="px-3 py-2 border-b border-[var(--edge)] flex flex-wrap items-center justify-between gap-2 bg-[var(--paper-2)]">
          <div className="flex items-center gap-1">
            {(["raw", "tree", "table", "schema", "yaml", "csv"] as const).map(
              (t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`px-2.5 py-1 rounded-[var(--r-sm)] text-[12px] font-semibold capitalize cursor-pointer ${
                    tab === t
                      ? "bg-[var(--surface)] text-[var(--ink)] border border-[var(--edge-strong)]"
                      : "text-[var(--ink-3)] hover:text-[var(--ink)]"
                  }`}
                >
                  {t === "yaml" || t === "csv" ? t.toUpperCase() : t}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <label className="h-7 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer">
              <FolderOpen className="w-3.5 h-3.5" />
              Open
              <input
                type="file"
                accept=".json,.csv,.tsv,.yaml,.yml,.sql,.xml,.txt"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f) setInput(await f.text());
                }}
              />
            </label>
            <button
              type="button"
              onClick={() => setInput(isCsvTool ? SAMPLE_CSV : SAMPLE_JSON)}
              className="h-7 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Sample
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="h-7 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={() =>
                downloadBlob(
                  new Blob([convertedOutput || input], { type: "text/plain" }),
                  `${tool.slug}.${tab === "csv" ? "csv" : tab === "yaml" ? "yaml" : "json"}`
                )
              }
              className="h-7 px-2.5 rounded-[var(--r-sm)] bg-[var(--ink)] text-[var(--paper)] text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        </div>

        {/* Workspace */}
        {tab === "raw" ? (
          <textarea
            rows={18}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="w-full p-4 bg-[var(--field)] font-mono text-[13px] leading-relaxed text-[var(--ink)] outline-none resize-y"
          />
        ) : tab === "table" ? (
          <div className="overflow-x-auto max-h-[460px]">
            {tableRows.length === 0 ? (
              <div className="p-8 text-center text-[13px] text-[var(--ink-3)]">
                Provide an array of objects or CSV rows to view as a table.
              </div>
            ) : (
              <table className="w-full text-left text-[12.5px] border-collapse">
                <thead className="bg-[var(--paper-2)] border-b border-[var(--edge)]">
                  <tr>
                    {Object.keys(tableRows[0]).map((col) => (
                      <th key={col} className="px-3 py-2 font-semibold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line-soft)]">
                  {tableRows.slice(0, 100).map((row, idx) => (
                    <tr key={idx} className="hover:bg-[var(--hover)]">
                      {Object.keys(tableRows[0]).map((col) => (
                        <td key={col} className="px-3 py-2 font-mono text-[12px]">
                          {String(row[col] ?? "")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : tab === "tree" ? (
          <pre className="p-4 bg-[var(--field)] font-mono text-[12.5px] overflow-auto max-h-[460px]">
            {parsedJson.ok
              ? JSON.stringify(parsedJson.value, null, 2)
              : parsedJson.error}
          </pre>
        ) : (
          <pre className="p-4 bg-[var(--field)] font-mono text-[12.5px] overflow-auto max-h-[460px]">
            {convertedOutput}
          </pre>
        )}

        {/* Validation footer */}
        <div className="px-4 py-2 border-t border-[var(--edge)] bg-[var(--paper-2)] flex items-center justify-between text-[12px]">
          {parsedJson.ok ? (
            <span className="inline-flex items-center gap-1.5 text-[var(--success)] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Valid syntax
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[var(--danger)] font-medium">
              <XCircle className="w-3.5 h-3.5" />
              {parsedJson.error}
            </span>
          )}
          <span className="text-[var(--ink-3)] font-mono">
            {input.length} chars · {input.split("\n").length} lines
          </span>
        </div>
      </div>

      {/* Right Settings Panel */}
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-4">
        <div className="flex items-center gap-2 font-bold text-[13.5px]">
          <FileCode2 className="w-4 h-4 text-[var(--ink-3)]" />
          <span>Formatting</span>
        </div>

        <div className="space-y-2">
          <div className="text-[12px] text-[var(--ink-3)]">Indentation</div>
          <div className="grid grid-cols-3 gap-1">
            {([2, 4, "\t"] as const).map((sp) => (
              <button
                key={String(sp)}
                type="button"
                onClick={() => setIndent(sp)}
                className={`py-1.5 rounded-[var(--r-sm)] text-[12px] font-semibold border cursor-pointer ${
                  indent === sp
                    ? "bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]"
                    : "bg-[var(--paper-2)] text-[var(--ink-2)] border-[var(--edge)]"
                }`}
              >
                {sp === "\t" ? "Tab" : `${sp} spaces`}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center justify-between text-[12.5px]">
          <span>Sort keys alphabetically</span>
          <input
            type="checkbox"
            checked={sortKeys}
            onChange={(e) => setSortKeys(e.target.checked)}
          />
        </label>

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            type="button"
            onClick={beautify}
            className="h-9 rounded-[var(--r-sm)] bg-[var(--cat)] text-[#161513] font-semibold text-[12.5px] cursor-pointer"
          >
            Beautify
          </button>
          <button
            type="button"
            onClick={minify}
            className="h-9 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--hover)] font-semibold text-[12.5px] cursor-pointer"
          >
            Minify
          </button>
        </div>
      </div>
    </div>
  );
}
