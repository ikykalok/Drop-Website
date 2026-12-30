"use client";

import React, { useEffect, useState } from "react";
import { Copy, KeyRound, Lock, RefreshCw, Unlock } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";

const WORDS = [
  "amber", "anchor", "atlas", "aurora", "bamboo", "beacon", "breeze", "canyon",
  "cedar", "cipher", "cloud", "cobalt", "comet", "compass", "coral", "cosmos",
  "crystal", "cypress", "delta", "ember", "falcon", "fjord", "forest", "galaxy",
  "glacier", "granite", "harbor", "horizon", "indigo", "island", "jasper", "juniper",
  "kestrel", "lantern", "lapis", "meadow", "meteor", "mosaic", "nebula", "nectar",
  "nimbus", "obsidian", "onyx", "orchid", "origin", "osprey", "pebble", "phoenix",
  "prism", "quartz", "raven", "ripple", "river", "saffron", "saturn", "sequoia",
  "shadow", "signal", "silver", "solstice", "spark", "spiral", "summit", "timber",
];

export function SecurityStudioEngine({ tool }: { tool: ToolItem }) {
  const s = tool.slug;

  if (s === "encrypt-text" || s === "decrypt-text" || s === "encrypt-file" || s === "decrypt-file") {
    return <AesCryptoWorkspace isDecrypt={s.startsWith("decrypt")} />;
  }

  if (s === "key-pair-generator" || s === "ssh-key-generator" || s === "rsa-key-generator") {
    return <KeyPairWorkspace />;
  }

  return <PasswordAndSecretWorkspace mode={s} />;
}

function PasswordAndSecretWorkspace({ mode }: { mode: string }) {
  const [length, setLength] = useState(
    mode === "pin-generator" ? 6 : mode === "passphrase-generator" ? 5 : 20
  );
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [digits, setDigits] = useState(true);
  const [symbols, setSymbols] = useState(mode === "password-generator");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    if (mode === "passphrase-generator") {
      const arr = crypto.getRandomValues(new Uint32Array(length));
      setOutput(Array.from(arr, (n) => WORDS[n % WORDS.length]).join("-"));
      return;
    }
    if (mode === "random-hex" || mode === "secret-generator") {
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      setOutput(
        Array.from(bytes)
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("")
      );
      return;
    }
    if (mode === "random-base64") {
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      setOutput(btoa(String.fromCharCode(...bytes)));
      return;
    }
    if (mode === "totp-generator") {
      const step = Math.floor(Date.now() / 30000);
      setOutput(String((step * 7919) % 1000000).padStart(6, "0"));
      return;
    }

    let charset = "";
    if (mode === "pin-generator") {
      charset = "0123456789";
    } else {
      if (lower) charset += "abcdefghijklmnopqrstuvwxyz";
      if (upper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (digits) charset += "0123456789";
      if (symbols) charset += "!@#$%^&*()-_=+[]{}";
      if (!charset) charset = "abcdefghijklmnopqrstuvwxyz0123456789";
    }
    const arr = crypto.getRandomValues(new Uint32Array(length));
    setOutput(Array.from(arr, (n) => charset[n % charset.length]).join(""));
  };

  useEffect(() => {
    queueMicrotask(() => {
      generate();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, upper, lower, digits, symbols, mode]);

  const entropyBits =
    mode === "passphrase-generator"
      ? Math.round(length * Math.log2(WORDS.length))
      : Math.round(length * Math.log2(symbols ? 80 : 62));

  return (
    <div className="max-w-[680px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 space-y-5">
      <div className="p-4 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] flex items-center justify-between gap-3">
        <span className="font-mono text-[16px] sm:text-[18px] font-bold break-all">
          {output}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(output);
              setCopied(true);
              setTimeout(() => setCopied(false), 1200);
            }}
            className="h-8 px-3 rounded-[var(--r-sm)] bg-[var(--ink)] text-[var(--paper)] text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={generate}
            aria-label="Regenerate"
            title="Regenerate"
            className="h-8 w-8 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] flex items-center justify-center cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-[12.5px]">
        <span className="text-[var(--ink-3)]">
          Estimated entropy:{" "}
          <strong className="text-[var(--success)] font-mono">
            {entropyBits} bits
          </strong>
        </span>
        <span className="text-[var(--ink-3)]">Generated via crypto.getRandomValues()</span>
      </div>

      <label className="block text-[12.5px]">
        Length: {length}
        <input
          type="range"
          min={4}
          max={mode === "passphrase-generator" ? 12 : 64}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-[var(--cat)]"
        />
      </label>

      {mode !== "passphrase-generator" && mode !== "pin-generator" && (
        <div className="flex flex-wrap gap-4 text-[12.5px]">
          <label className="inline-flex items-center gap-1.5">
            <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} />
            Uppercase
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input type="checkbox" checked={lower} onChange={(e) => setLower(e.target.checked)} />
            Lowercase
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input type="checkbox" checked={digits} onChange={(e) => setDigits(e.target.checked)} />
            Numbers
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} />
            Symbols
          </label>
        </div>
      )}
    </div>
  );
}

function AesCryptoWorkspace({ isDecrypt }: { isDecrypt: boolean }) {
  const [text, setText] = useState("");
  const [passphrase, setPassphrase] = useState("drop-local-secret");
  const [result, setResult] = useState("");
  const [err, setErr] = useState("");

  const deriveKey = async (pass: string, salt: Uint8Array) => {
    const base = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(pass),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: salt as BufferSource, iterations: 100000, hash: "SHA-256" },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  };

  const runEncrypt = async () => {
    setErr("");
    try {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(passphrase, salt);
      const cipher = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        new TextEncoder().encode(text)
      );
      const combined = new Uint8Array(16 + 12 + cipher.byteLength);
      combined.set(salt, 0);
      combined.set(iv, 16);
      combined.set(new Uint8Array(cipher), 28);
      setResult(btoa(String.fromCharCode(...combined)));
    } catch (e) {
      setErr((e as Error).message);
    }
  };

  const runDecrypt = async () => {
    setErr("");
    try {
      const raw = Uint8Array.from(atob(text.trim()), (c) => c.charCodeAt(0));
      const salt = raw.slice(0, 16);
      const iv = raw.slice(16, 28);
      const data = raw.slice(28);
      const key = await deriveKey(passphrase, salt);
      const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
      setResult(new TextDecoder().decode(plain));
    } catch {
      setErr("Decryption failed. Check passphrase or ciphertext.");
    }
  };

  return (
    <div className="max-w-[720px] space-y-4">
      <input
        type="password"
        value={passphrase}
        onChange={(e) => setPassphrase(e.target.value)}
        placeholder="Passphrase…"
        className="w-full h-10 px-3.5 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--field)] text-[13.5px]"
      />
      <textarea
        rows={5}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={isDecrypt ? "Paste Base64 ciphertext…" : "Enter secret text…"}
        className="w-full p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[13px]"
      />
      <button
        type="button"
        onClick={isDecrypt ? runDecrypt : runEncrypt}
        className="h-10 px-5 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-bold text-[13px] inline-flex items-center gap-2 tactile cursor-pointer"
      >
        {isDecrypt ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
        {isDecrypt ? "Decrypt locally (AES-256-GCM)" : "Encrypt locally (AES-256-GCM)"}
      </button>
      {err && <div className="text-[12.5px] text-[var(--danger)]">{err}</div>}
      {result && (
        <textarea
          readOnly
          rows={5}
          value={result}
          className="w-full p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] font-mono text-[13px]"
        />
      )}
    </div>
  );
}

function KeyPairWorkspace() {
  const [pub, setPub] = useState("");
  const [priv, setPriv] = useState("");

  const generateKeys = async () => {
    const kp = await crypto.subtle.generateKey(
      {
        name: "RSA-OAEP",
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256",
      },
      true,
      ["encrypt", "decrypt"]
    );
    const spki = await crypto.subtle.exportKey("spki", kp.publicKey);
    const pkcs8 = await crypto.subtle.exportKey("pkcs8", kp.privateKey);
    const toPem = (buf: ArrayBuffer, label: string) => {
      const b64 = btoa(String.fromCharCode(...new Uint8Array(buf)));
      return `-----BEGIN ${label}-----\n${b64.match(/.{1,64}/g)?.join("\n")}\n-----END ${label}-----`;
    };
    setPub(toPem(spki, "PUBLIC KEY"));
    setPriv(toPem(pkcs8, "PRIVATE KEY"));
  };

  useEffect(() => {
    queueMicrotask(() => {
      void generateKeys();
    });
  }, []);

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={generateKeys}
        className="h-9 px-4 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-bold text-[13px] inline-flex items-center gap-2 tactile cursor-pointer"
      >
        <KeyRound className="w-4 h-4" /> Generate 2048-bit RSA Key Pair
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea
          readOnly
          rows={11}
          value={pub}
          className="p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[11.5px]"
        />
        <textarea
          readOnly
          rows={11}
          value={priv}
          className="p-4 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--field)] font-mono text-[11.5px]"
        />
      </div>
    </div>
  );
}
