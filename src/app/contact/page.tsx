"use client";

import React from "react";
import Link from "next/link";
import { Bug, Coffee, Lightbulb, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { localizePath } from "@/lib/i18n";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell, SOCIAL_LINKS } from "@/components/jellykit/AppShell";

export default function ContactPage() {
  const { locale, t } = useApp();
  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-bold">{t.navigation.contact}</span>
        </div>
      }
    >
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] text-[#141414] p-6 sm:p-8 shadow-[var(--sh)] space-y-4">
          <h1 className="display text-[36px] sm:text-[46px]">Contact DROP</h1>
          <p className="text-[15px] font-medium max-w-[600px]">
            Questions, bug reports, or new tool requests? Reach out directly via email or social links below.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={SOCIAL_LINKS.email}
              className="h-10 px-4 rounded-[var(--r)] bg-[var(--surface)] text-[#141414] font-bold text-[13px] inline-flex items-center gap-2 tactile"
            >
              <Mail className="w-4 h-4" />
              {SOCIAL_LINKS.emailText}
            </a>
            <a
              href={SOCIAL_LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-[var(--r)] bg-[var(--surface)] text-[#141414] font-bold text-[13px] inline-flex items-center gap-2 tactile"
            >
              X @ikykAlok
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-[var(--r)] bg-[var(--surface)] text-[#141414] font-bold text-[13px] inline-flex items-center gap-2 tactile"
            >
              GitHub @ikykalok
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-[var(--r)] bg-[var(--surface)] text-[#141414] font-bold text-[13px] inline-flex items-center gap-2 tactile"
            >
              Instagram @ikyk.alok
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href={`${SOCIAL_LINKS.email}?subject=DROP%20Bug%20Report`}
            className="p-5 rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-[8px] border-2 border-[var(--edge-strong)] bg-[var(--coral)] text-[#141414] flex items-center justify-center">
                <Bug className="w-4 h-4" />
              </div>
              <div className="font-black text-[13px] tracking-wider uppercase">
                REPORT A BUG
              </div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Found a browser edge case or broken tool? Send details and file format.
              </p>
            </div>
            <span className="text-[12.5px] font-bold">Email me →</span>
          </a>

          <a
            href={`${SOCIAL_LINKS.email}?subject=DROP%20Tool%20Request`}
            className="p-5 rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-[8px] border-2 border-[var(--edge-strong)] bg-[var(--yellow)] text-[#141414] flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div className="font-black text-[13px] tracking-wider uppercase">
                REQUEST A TOOL
              </div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Have a local-first utility you wish existed? Suggest it here.
              </p>
            </div>
            <span className="text-[12.5px] font-bold">Email me →</span>
          </a>

          <a
            href={SOCIAL_LINKS.x}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-[8px] border-2 border-[var(--edge-strong)] bg-[var(--lavender)] text-[#141414] flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="font-black text-[13px] tracking-wider uppercase">
                SAY HI
              </div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Message @ikykAlok on X or @ikyk.alok on Instagram anytime.
              </p>
            </div>
            <span className="text-[12.5px] font-bold">Open X →</span>
          </a>
        </div>

        <div className="p-5 rounded-[var(--r-lg)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] border-2 border-[var(--edge-strong)] bg-[var(--mint)] text-[#141414] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[14px]">Privacy &amp; Support</div>
              <div className="text-[12.5px] text-[var(--ink-3)]">
                Read how DROP processes files 100% locally in your browser.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={SOCIAL_LINKS.coffee}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3.5 rounded-[var(--r-sm)] bg-[var(--yellow)] text-[#141414] text-[12.5px] font-bold inline-flex items-center gap-1.5 tactile"
            >
              <Coffee className="w-3.5 h-3.5" />
              Buy me a coffee
            </a>
            <Link
              href={localizePath("/privacy/", locale)}
              className="h-9 px-3.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--hover)] text-[12.5px] font-bold inline-flex items-center"
            >
              {t.settings.privacyTitle} →
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
