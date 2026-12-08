"use client";

import React from "react";
import Link from "next/link";
import { Bug, Lightbulb, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/jellykit/AppShell";

export default function ContactPage() {
  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-semibold">Contact</span>
        </div>
      }
    >
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-3">
          <h1 className="display text-[36px] sm:text-[44px]">Contact</h1>
          <p className="text-[14.5px] text-[var(--ink-2)]">
            Made by <strong>Abhinav Jha</strong>. Questions, bug reports, tool requests, or sponsorship inquiries:
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="https://x.com/AbhinavXJ"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-[var(--r)] bg-[var(--yellow)] text-[#161513] font-semibold text-[13.5px] inline-flex items-center gap-2 tactile"
            >
              @AbhinavXJ on X
            </a>
            <a
              href="mailto:abhinavjha10715@gmail.com"
              className="h-10 px-4 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] font-semibold text-[13.5px] inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              abhinavjha10715@gmail.com
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="mailto:abhinavjha10715@gmail.com?subject=Jellykit%20Bug%20Report"
            className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <Bug className="w-5 h-5 text-[var(--danger)]" />
              <div className="font-extrabold text-[13px] tracking-wider uppercase">
                REPORT A BUG
              </div>
              <p className="text-[12.5px] text-[var(--ink-3)]">
                Found a browser edge case or broken tool? Send details and file format.
              </p>
            </div>
            <span className="text-[12.5px] font-semibold">Email me →</span>
          </a>

          <a
            href="mailto:abhinavjha10715@gmail.com?subject=Jellykit%20Tool%20Request"
            className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <Lightbulb className="w-5 h-5 text-[var(--yellow)]" />
              <div className="font-extrabold text-[13px] tracking-wider uppercase">
                REQUEST A TOOL
              </div>
              <p className="text-[12.5px] text-[var(--ink-3)]">
                Have a local-first utility you wish existed? Suggest it here.
              </p>
            </div>
            <span className="text-[12.5px] font-semibold">Email me →</span>
          </a>

          <a
            href="mailto:abhinavjha10715@gmail.com?subject=Hello%20Jellykit"
            className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] hover:border-[var(--edge-strong)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <MessageCircle className="w-5 h-5 text-[var(--accent)]" />
              <div className="font-extrabold text-[13px] tracking-wider uppercase">
                SAY HI
              </div>
              <p className="text-[12.5px] text-[var(--ink-3)]">
                DM @AbhinavXJ on X or email for sponsorship slots or feedback.
              </p>
            </div>
            <span className="text-[12.5px] font-semibold">Email me →</span>
          </a>
        </div>

        <div className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[var(--success)]" />
            <div>
              <div className="font-semibold text-[14px]">Privacy questions?</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Read how Jellykit processes files 100% locally in your browser.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="mailto:abhinavjha10715@gmail.com"
              className="h-9 px-3.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--hover)] text-[12.5px] font-semibold inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
            <Link
              href="/privacy/"
              className="h-9 px-3.5 rounded-[var(--r-sm)] bg-[var(--ink)] text-[var(--paper)] text-[12.5px] font-semibold inline-flex items-center"
            >
              Privacy Center →
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
