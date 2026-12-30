"use client";

import React, { useEffect, useMemo, useState } from "react";
import { diffLines } from "diff";
import { Copy, Play, RefreshCw } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { useApp } from "@/components/jellykit/AppContext";

export function DevStudioEngine({ tool }: { tool: ToolItem }) {
  const s = tool.slug;

  // Regex Tester
  if (s === "regex-tester" || s === "regex-library" || s === "regex-escape" || s === "regex-splitter" || s === "regex-match-extractor") {
    return <RegexWorkspace />;
  }

  // Diff Checker
  if (s === "diff-checker" || s === "text-diff" || s === "markdown-diff" || s === "json-diff") {
    return <DiffWorkspace />;
  }

  // Hash & UUID / NanoID
  if (s === "hash-generator") return <HashWorkspace />;
  if (s === "uuid-generator" || s === "nanoid-generator") return <IdGeneratorWorkspace isNano={s === "nanoid-generator"} />;

  // Timestamp
  if (s === "timestamp-converter" || s === "unix-timestamp") return <TimestampWorkspace />;

  // JWT
  if (s === "jwt-decoder" || s === "jwt-inspect" || s === "jwt-generator") return <JwtWorkspace />;

  // Playground
  if (s === "html-playground" || s === "css-playground" || s === "javascript-playground") {
    return <PlaygroundWorkspace />;
  }

  // Reference / Info tools
  if (s === "http-status") {
    return <HttpStatusReference />;
  }

  // Default Transform / Encoder / Decoder / Subnet / URL / Cron / Chmod
  return <GenericDevTransform tool={tool} />;
}

function RegexWorkspace() {
  const [pattern, setPattern] = useState("\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,}\\b");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState(
    "Contact Kanufreefire07@gmail.com or ada@example.com for local-first tool updates."
  );

  const matches = useMemo(() => {
    try {
      const re = new RegExp(pattern, flags.includes("g") ? flags : `${flags}g`);
      return Array.from(text.matchAll(re)).map((m) => ({
        value: m[0],
        index: m.index ?? 0,
        groups: m.slice(1),
      }));
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [pattern, flags, text]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_110px] gap-3">
        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="Regular expression…"
          className="h-10 px-3.5 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[13.5px]"
        />
        <input
          type="text"
          value={flags}
          onChange={(e) => setFlags(e.target.value)}
          placeholder="Flags (gim)"
          className="h-10 px-3 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[13.5px]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea
          rows={10}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[13px]"
        />
        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-2">
          <div className="font-bold text-[13px]">
            {"error" in matches
              ? `Regex Error: ${matches.error}`
              : `${matches.length} match(es)`}
          </div>
          {!("error" in matches) && (
            <div className="space-y-1.5 max-h-[240px] overflow-y-auto">
              {matches.map((m, i) => (
                <div
                  key={i}
                  className="p-2 rounded-[var(--r-sm)] bg-[var(--paper-2)] font-mono text-[12.5px] flex items-center justify-between"
                >
                  <span>{m.value}</span>
                  <span className="text-[var(--ink-3)] text-[11px]">@{m.index}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DiffWorkspace() {
  const { pendingFile, setPendingFile } = useApp();
  const [left, setLeft] = useState("const local = true;\nconst tools = 540;\nconst cloud = true;");
  const [right, setRight] = useState("const local = true;\nconst tools = 548;\nconst offline = true;");

  useEffect(() => {
    if (!pendingFile) return;
    const f = pendingFile;
    setPendingFile(null);
    f.text().then((content) => setLeft(content));
  }, [pendingFile, setPendingFile]);

  const parts = useMemo(() => diffLines(left, right), [left, right]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea
          rows={9}
          value={left}
          onChange={(e) => setLeft(e.target.value)}
          placeholder="Original text…"
          className="p-3.5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[12.5px]"
        />
        <textarea
          rows={9}
          value={right}
          onChange={(e) => setRight(e.target.value)}
          placeholder="Modified text…"
          className="p-3.5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[12.5px]"
        />
      </div>
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 font-mono text-[12.5px] space-y-1 overflow-x-auto">
        {parts.map((part, idx) => (
          <pre
            key={idx}
            className={
              part.added
                ? "bg-[var(--success-soft)] text-[var(--success)] px-2 py-0.5 rounded"
                : part.removed
                ? "bg-[var(--danger-soft)] text-[var(--danger)] px-2 py-0.5 rounded"
                : "text-[var(--ink-2)] px-2 py-0.5"
            }
          >
            {part.value}
          </pre>
        ))}
      </div>
    </div>
  );
}

function HashWorkspace() {
  const [text, setText] = useState("hello drop");
  const [hashes, setHashes] = useState<Record<string, string>>({});

  useEffect(() => {
    const enc = new TextEncoder().encode(text);
    const algos = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;
    Promise.all(
      algos.map(async (alg) => {
        const buf = await crypto.subtle.digest(alg, enc);
        const hex = Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        return [alg, hex] as const;
      })
    ).then((pairs) => setHashes(Object.fromEntries(pairs)));
  }, [text]);

  return (
    <div className="space-y-4">
      <textarea
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to hash…"
        className="w-full p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[13px]"
      />
      <div className="space-y-2.5">
        {Object.entries(hashes).map(([alg, hex]) => (
          <div
            key={alg}
            className="p-3.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[var(--ink-3)]">{alg}</div>
              <div className="font-mono text-[12.5px] break-all">{hex}</div>
            </div>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(hex)}
              className="p-2 rounded hover:bg-[var(--hover)] cursor-pointer shrink-0"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function IdGeneratorWorkspace({ isNano }: { isNano: boolean }) {
  const [count, setCount] = useState(8);
  const [ids, setIds] = useState<string[]>([]);

  const generate = () => {
    const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_-";
    const list: string[] = [];
    for (let i = 0; i < count; i++) {
      if (isNano) {
        const arr = crypto.getRandomValues(new Uint8Array(21));
        list.push(Array.from(arr, (b) => alphabet[b % alphabet.length]).join(""));
      } else {
        list.push(crypto.randomUUID());
      }
    }
    setIds(list);
  };

  useEffect(() => {
    queueMicrotask(() => {
      generate();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, isNano]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={generate}
          className="h-9 px-4 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-semibold text-[13px] inline-flex items-center gap-2 tactile cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Regenerate
        </button>
        <input
          type="number"
          min={1}
          max={100}
          value={count}
          onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value))))}
          className="w-20 h-9 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[13px]"
        />
      </div>
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] divide-y divide-[var(--line-soft)]">
        {ids.map((id) => (
          <div key={id} className="px-4 py-2.5 flex items-center justify-between font-mono text-[13px]">
            <span>{id}</span>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(id)}
              className="p-1.5 rounded hover:bg-[var(--hover)] cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimestampWorkspace() {
  const [epoch, setEpoch] = useState(() => Math.floor(Date.now() / 1000));
  const date = useMemo(() => new Date(epoch * 1000), [epoch]);

  return (
    <div className="space-y-4 max-w-[680px]">
      <div className="flex gap-2">
        <input
          type="number"
          value={epoch}
          onChange={(e) => setEpoch(Number(e.target.value))}
          className="flex-1 h-10 px-3.5 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono text-[14px]"
        />
        <button
          type="button"
          onClick={() => setEpoch(Math.floor(Date.now() / 1000))}
          className="h-10 px-4 rounded-[var(--r)] bg-[var(--ink)] text-[var(--paper)] font-semibold text-[13px] cursor-pointer"
        >
          Now
        </button>
      </div>
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] divide-y divide-[var(--line-soft)] text-[13px]">
        <div className="p-3.5 flex justify-between">
          <span className="text-[var(--ink-3)]">ISO 8601</span>
          <span className="font-mono">{date.toISOString()}</span>
        </div>
        <div className="p-3.5 flex justify-between">
          <span className="text-[var(--ink-3)]">UTC</span>
          <span className="font-mono">{date.toUTCString()}</span>
        </div>
        <div className="p-3.5 flex justify-between">
          <span className="text-[var(--ink-3)]">Local</span>
          <span className="font-mono">{date.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

function JwtWorkspace() {
  const [token, setToken] = useState(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBMb3ZlbGFjZSIsImlhdCI6MTUxNjIzOTAyMn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
  );

  const decoded = useMemo(() => {
    try {
      const [h, p] = token.split(".");
      const decodePart = (str: string) =>
        JSON.parse(atob(str.replace(/-/g, "+").replace(/_/g, "/")));
      return {
        header: decodePart(h),
        payload: decodePart(p),
      };
    } catch {
      return null;
    }
  }, [token]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <textarea
        rows={10}
        value={token}
        onChange={(e) => setToken(e.target.value)}
        className="p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[12.5px] break-all"
      />
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-3">
        {decoded ? (
          <>
            <div>
              <div className="text-[11px] font-bold uppercase text-[var(--ink-3)] mb-1">
                Header
              </div>
              <pre className="p-3 rounded bg-[var(--field)] font-mono text-[12px]">
                {JSON.stringify(decoded.header, null, 2)}
              </pre>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase text-[var(--ink-3)] mb-1">
                Payload
              </div>
              <pre className="p-3 rounded bg-[var(--field)] font-mono text-[12px]">
                {JSON.stringify(decoded.payload, null, 2)}
              </pre>
            </div>
          </>
        ) : (
          <div className="text-[13px] text-[var(--danger)]">Invalid JWT format</div>
        )}
      </div>
    </div>
  );
}

function PlaygroundWorkspace() {
  const [code, setCode] = useState(
    `<div style="font-family:sans-serif;padding:24px">\n  <h2>Hello from DROP Sandbox</h2>\n  <button onclick="this.textContent='Clicked!'">Click me</button>\n</div>`
  );
  const [srcDoc, setSrcDoc] = useState(code);

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setSrcDoc(code)}
        className="h-9 px-4 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-semibold text-[13px] inline-flex items-center gap-2 cursor-pointer"
      >
        <Play className="w-3.5 h-3.5" />
        Run Preview
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea
          rows={14}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[12.5px]"
        />
        <iframe
          title="Sandbox preview"
          sandbox="allow-scripts"
          srcDoc={srcDoc}
          className="w-full h-[340px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-white"
        />
      </div>
    </div>
  );
}

function HttpStatusReference() {
  const codes = [
    ["200", "OK", "Standard response for successful HTTP requests"],
    ["201", "Created", "Request has been fulfilled, resulting in a new resource"],
    ["204", "No Content", "Server successfully processed request, no content returned"],
    ["301", "Moved Permanently", "Resource permanently moved to new URI"],
    ["304", "Not Modified", "Resource has not been modified since last request"],
    ["400", "Bad Request", "Server cannot process request due to client error"],
    ["401", "Unauthorized", "Authentication is required and has failed or not been provided"],
    ["403", "Forbidden", "Server refuses to authorize the request"],
    ["404", "Not Found", "Requested resource could not be found"],
    ["429", "Too Many Requests", "User has sent too many requests in a given time"],
    ["500", "Internal Server Error", "Generic unexpected server condition"],
    ["502", "Bad Gateway", "Invalid response from upstream server"],
    ["503", "Service Unavailable", "Server is currently overloaded or down for maintenance"],
  ];

  return (
    <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] divide-y divide-[var(--line-soft)]">
      {codes.map(([code, name, desc]) => (
        <div key={code} className="px-4 py-3 flex items-center gap-4 text-[13px]">
          <span className="font-mono font-bold px-2 py-0.5 rounded bg-[var(--cat-tint)]">
            {code}
          </span>
          <span className="font-semibold w-44 shrink-0">{name}</span>
          <span className="text-[var(--ink-3)]">{desc}</span>
        </div>
      ))}
    </div>
  );
}

function GenericDevTransform({ tool }: { tool: ToolItem }) {
  const { pendingFile, setPendingFile } = useApp();
  const [input, setInput] = useState(
    tool.slug.includes("url")
      ? "https://drop.tools/url-cleaner/?utm_source=x&utm_medium=social&ref=home"
      : tool.slug.startsWith("html-")
      ? "<!doctype html><html><body><h1>Hello</h1><p>Local HTML</p></body></html>"
      : "Hello DROP! 100% local."
  );

  useEffect(() => {
    if (!pendingFile) return;
    const f = pendingFile;
    setPendingFile(null);
    f.text().then((content) => setInput(content));
  }, [pendingFile, setPendingFile]);

  const output = useMemo(() => {
    const s = tool.slug;
    try {
      if (s === "html-formatter") {
        let indent = 0;
        return input
          .replace(/>\s*</g, ">\n<")
          .split("\n")
          .map((line) => {
            const trimmed = line.trim();
            if (/^<\//.test(trimmed)) indent = Math.max(0, indent - 1);
            const padded = "  ".repeat(indent) + trimmed;
            if (/^<[^/!][^>]*[^/]>$/.test(trimmed) && !/<\/[^>]+>$/.test(trimmed)) {
              indent += 1;
            }
            return padded;
          })
          .join("\n");
      }
      if (s === "html-minifier" || s === "css-minifier") {
        return input.replace(/<!--[\s\S]*?-->/g, "").replace(/\s+/g, " ").trim();
      }
      if (s === "css-formatter") {
        return input
          .replace(/\{/g, " {\n  ")
          .replace(/;\s*/g, ";\n  ")
          .replace(/\}/g, "\n}\n")
          .trim();
      }
      if (s === "base64") return btoa(unescape(encodeURIComponent(input)));
      if (s === "base64-decode") return decodeURIComponent(escape(atob(input.trim())));
      if (s === "url-encoder") return encodeURIComponent(input);
      if (s === "url-decoder") return decodeURIComponent(input);
      if (s === "url-cleaner" || s === "utm-cleaner") {
        const u = new URL(input.trim());
        Array.from(u.searchParams.keys()).forEach((k) => {
          if (k.startsWith("utm_") || k === "fbclid" || k === "gclid") {
            u.searchParams.delete(k);
          }
        });
        return u.toString();
      }
      if (s === "url-parser") {
        const u = new URL(input.trim());
        return JSON.stringify(
          {
            protocol: u.protocol,
            host: u.host,
            pathname: u.pathname,
            searchParams: Object.fromEntries(u.searchParams.entries()),
            hash: u.hash,
          },
          null,
          2
        );
      }
      if (s === "hex-encoder") {
        return Array.from(new TextEncoder().encode(input))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join(" ");
      }
      if (s === "hex-decoder") {
        const bytes = input
          .trim()
          .split(/\s+/)
          .map((h) => parseInt(h, 16));
        return new TextDecoder().decode(new Uint8Array(bytes));
      }
      if (s === "binary-converter") {
        return Array.from(new TextEncoder().encode(input))
          .map((b) => b.toString(2).padStart(8, "0"))
          .join(" ");
      }
      if (s === "rot13") {
        return input.replace(/[a-zA-Z]/g, (c) =>
          String.fromCharCode(
            (c <= "Z" ? 90 : 122) >= c.charCodeAt(0) + 13
              ? c.charCodeAt(0) + 13
              : c.charCodeAt(0) - 13
          )
        );
      }
      if (s === "html-entities") {
        return input
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }
      if (s === "html-decode") {
        const doc = new DOMParser().parseFromString(input, "text/html");
        return doc.documentElement.textContent ?? "";
      }
      return btoa(unescape(encodeURIComponent(input)));
    } catch (e) {
      return `Error: ${(e as Error).message}`;
    }
  }, [input, tool.slug]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="space-y-2">
        <div className="text-[12px] font-semibold text-[var(--ink-3)]">Input</div>
        <textarea
          rows={10}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[13px]"
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-semibold text-[var(--ink-3)]">
            Output
          </span>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(output)}
            className="text-[12px] font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" /> Copy
          </button>
        </div>
        <textarea
          readOnly
          rows={10}
          value={output}
          className="w-full p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] font-mono text-[13px]"
        />
      </div>
    </div>
  );
}
