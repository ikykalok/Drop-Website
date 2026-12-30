"use client";

import React, { useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";

interface LineItem {
  id: string;
  description: string;
  qty: number;
  price: number;
}

export function BusinessStudioEngine({ tool }: { tool: ToolItem }) {
  const docTitle = tool.name.replace(" Generator", "").toUpperCase();
  const [fromName, setFromName] = useState("DROP Studio");
  const [toName, setToName] = useState("Acme Corporation");
  const [docNumber, setDocNumber] = useState("INV-2026-001");
  const [currency, setCurrency] = useState("$");
  const [taxRate, setTaxRate] = useState(10);
  const [items, setItems] = useState<LineItem[]>([
    { id: "1", description: "Design & Prototyping", qty: 10, price: 120 },
    { id: "2", description: "Frontend Implementation", qty: 15, price: 140 },
  ]);

  const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
  const tax = (subtotal * taxRate) / 100;
  const total = subtotal + tax;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
      {/* Printable Document Sheet */}
      <div className="rounded-[var(--r-lg)] border border-[var(--edge-strong)] bg-white text-[#161513] p-6 sm:p-8 space-y-6 shadow-[var(--sh)]">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/10 pb-5">
          <div>
            <div className="text-[24px] font-extrabold tracking-tight">
              {docTitle}
            </div>
            <div className="font-mono text-[12px] text-[#6e6a62]">
              #{docNumber} · {new Date().toLocaleDateString()}
            </div>
          </div>
          <div className="text-right text-[13px]">
            <div className="font-bold">{fromName}</div>
            <div className="text-[#6e6a62]">Bill to: {toName}</div>
          </div>
        </div>

        <table className="w-full text-left text-[13px] border-collapse">
          <thead>
            <tr className="border-b border-black/15 text-[#6e6a62] text-[11.5px] uppercase">
              <th className="py-2">Description</th>
              <th className="py-2 text-right w-20">Qty</th>
              <th className="py-2 text-right w-24">Rate</th>
              <th className="py-2 text-right w-28">Amount</th>
              <th className="py-2 w-8" />
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10">
            {items.map((it) => (
              <tr key={it.id}>
                <td className="py-2 pr-2">
                  <input
                    type="text"
                    value={it.description}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((x) =>
                          x.id === it.id ? { ...x, description: e.target.value } : x
                        )
                      )
                    }
                    className="w-full bg-transparent outline-none font-medium"
                  />
                </td>
                <td className="py-2 text-right">
                  <input
                    type="number"
                    value={it.qty}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((x) =>
                          x.id === it.id ? { ...x, qty: Number(e.target.value) } : x
                        )
                      )
                    }
                    className="w-16 text-right bg-transparent font-mono outline-none"
                  />
                </td>
                <td className="py-2 text-right">
                  <input
                    type="number"
                    value={it.price}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((x) =>
                          x.id === it.id ? { ...x, price: Number(e.target.value) } : x
                        )
                      )
                    }
                    className="w-20 text-right bg-transparent font-mono outline-none"
                  />
                </td>
                <td className="py-2 text-right font-mono font-semibold">
                  {currency}
                  {(it.qty * it.price).toFixed(2)}
                </td>
                <td className="py-2 text-right">
                  <button
                    type="button"
                    onClick={() =>
                      setItems((prev) => prev.filter((x) => x.id !== it.id))
                    }
                    className="text-black/40 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          type="button"
          onClick={() =>
            setItems((prev) => [
              ...prev,
              {
                id: String(Date.now()),
                description: "New line item",
                qty: 1,
                price: 100,
              },
            ])
          }
          className="text-[12px] font-semibold inline-flex items-center gap-1 text-[var(--primary)] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add line item
        </button>

        <div className="border-t border-black/15 pt-4 flex flex-col items-end gap-1 text-[13px]">
          <div className="flex justify-between w-56">
            <span className="text-[#6e6a62]">Subtotal</span>
            <span className="font-mono">
              {currency}
              {subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between w-56">
            <span className="text-[#6e6a62]">Tax ({taxRate}%)</span>
            <span className="font-mono">
              {currency}
              {tax.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between w-56 text-[16px] font-extrabold pt-1 border-t border-black/15">
            <span>Total</span>
            <span className="font-mono">
              {currency}
              {total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-3.5">
        <div className="font-bold text-[13.5px]">Document Details</div>
        <label className="block text-[12px]">
          From
          <input
            type="text"
            value={fromName}
            onChange={(e) => setFromName(e.target.value)}
            className="mt-1 w-full h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)]"
          />
        </label>
        <label className="block text-[12px]">
          Bill To
          <input
            type="text"
            value={toName}
            onChange={(e) => setToName(e.target.value)}
            className="mt-1 w-full h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)]"
          />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="text-[12px]">
            Number
            <input
              type="text"
              value={docNumber}
              onChange={(e) => setDocNumber(e.target.value)}
              className="mt-1 w-full h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono"
            />
          </label>
          <label className="text-[12px]">
            Currency
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="mt-1 w-full h-8 px-2 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)]"
            >
              <option value="$">USD ($)</option>
              <option value="€">EUR (€)</option>
              <option value="£">GBP (£)</option>
              <option value="₹">INR (₹)</option>
              <option value="¥">JPY (¥)</option>
            </select>
          </label>
        </div>
        <label className="block text-[12px]">
          Tax (%)
          <input
            type="number"
            value={taxRate}
            onChange={(e) => setTaxRate(Number(e.target.value))}
            className="mt-1 w-full h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--field)] font-mono"
          />
        </label>
        <button
          type="button"
          onClick={() => window.print()}
          className="w-full h-10 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-bold text-[13px] inline-flex items-center justify-center gap-2 tactile cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Print / Save as PDF
        </button>
      </div>
    </div>
  );
}
