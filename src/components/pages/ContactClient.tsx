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
        <div className="rounded-[var(--r-lg)] border border-[var(--edge-strong)] bg-[var(--surface)] p-6 sm:p-8 shadow-[var(--sh)] space-y-4">
          <div className="eyebrow-rule">Support &amp; Feedback</div>
          <h1 className="display text-[36px] sm:text-[46px] text-[var(--ink)]">Contact DROP</h1>
          <p className="text-[15px] text-[var(--ink-2)] max-w-[600px]">
            Questions, bug reports, or new tool requests? Reach out directly via email or social links below.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={SOCIAL_LINKS.email}
              className="h-10 px-5 rounded-full bg-[var(--sage-deep)] text-[#f4f5e6] font-semibold text-[13px] inline-flex items-center gap-2 tactile-primary"
            >
              <Mail className="w-4 h-4" />
              {SOCIAL_LINKS.emailText}
            </a>
            <a
              href={SOCIAL_LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full border border-[var(--edge-strong)] bg-[var(--field)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-medium text-[13px] inline-flex items-center gap-2 transition-colors"
            >
              X @ikykAlok
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full border border-[var(--edge-strong)] bg-[var(--field)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-medium text-[13px] inline-flex items-center gap-2 transition-colors"
            >
              GitHub @ikykalok
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full border border-[var(--edge-strong)] bg-[var(--field)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-medium text-[13px] inline-flex items-center gap-2 transition-colors"
            >
              Instagram @ikyk.alok
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href={`${SOCIAL_LINKS.email}?subject=DROP%20Bug%20Report`}
            className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-full border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[var(--sage-deep)] flex items-center justify-center">
                <Bug className="w-4 h-4" />
              </div>
              <div className="font-semibold text-[13px] tracking-wide uppercase">
                Report a bug
              </div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Found a browser edge case or broken tool? Send details and file format.
              </p>
            </div>
            <span className="text-[12.5px] font-semibold text-[var(--sage-deep)]">Email me →</span>
          </a>

          <a
            href={`${SOCIAL_LINKS.email}?subject=DROP%20Tool%20Request`}
            className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-full border border-[var(--edge-strong)] bg-[var(--sage-muted)]/18 text-[var(--sage-deep)] flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div className="font-semibold text-[13px] tracking-wide uppercase">
                Request a tool
              </div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Have a local-first utility you wish existed? Suggest it here.
              </p>
            </div>
            <span className="text-[12.5px] font-semibold text-[var(--sage-deep)]">Email me →</span>
          </a>

          <a
            href={SOCIAL_LINKS.x}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] press flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-full border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[var(--sage-deep)] flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="font-semibold text-[13px] tracking-wide uppercase">
                Say hi
              </div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Message @ikykAlok on X or @ikyk.alok on Instagram anytime.
              </p>
            </div>
            <span className="text-[12.5px] font-semibold text-[var(--sage-deep)]">Open X →</span>
          </a>
        </div>

        <div className="p-5 rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[var(--sage-muted)]/40 bg-[var(--sage-muted)]/16 text-[var(--sage-deep)] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-[14px]">Privacy &amp; Support</div>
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
              className="h-9 px-4 rounded-full bg-[var(--sage-deep)] text-[#f4f5e6] text-[12.5px] font-semibold inline-flex items-center gap-1.5 tactile-primary"
            >
              <Coffee className="w-3.5 h-3.5" />
              Buy me a coffee
            </a>
            <Link
              href={localizePath("/privacy/", locale)}
              className="h-9 px-4 rounded-full border border-[var(--edge-strong)] bg-[var(--paper-2)] hover:bg-[var(--hover)] text-[12.5px] font-semibold inline-flex items-center"
            >
              {t.settings.privacyTitle} →
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
