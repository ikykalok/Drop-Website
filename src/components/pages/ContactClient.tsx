"use client";

import React from "react";
import Link from "next/link";
import { Bug, Coffee, Lightbulb, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { localizePath } from "@/lib/i18n";
import { useApp } from "@/components/jellykit/AppContext";
import { AppShell, SOCIAL_LINKS } from "@/components/jellykit/AppShell";

export default function ContactClient() {
  const { locale, t } = useApp();
  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-bold">{t.navigation.contact}</span>
        </div>
      }
    >
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        <div className="nb-card bg-[var(--surface-2)] p-6 sm:p-8 space-y-4">
          <h1 className="headline-editorial text-[32px] sm:text-[42px] text-[var(--ink)]">Contact DROP</h1>
          <p className="text-[15px] text-[var(--ink-2)] max-w-[600px]">
            Questions, bug reports, or new tool requests? Reach out directly via email or social links below.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={SOCIAL_LINKS.email}
              className="h-10 px-4 rounded-[10px] btn-editorial-primary text-[13px] inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              {SOCIAL_LINKS.emailText}
            </a>
            <a
              href={SOCIAL_LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-[10px] btn-editorial-secondary text-[13px] inline-flex items-center gap-2"
            >
              X @ikykAlok
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-[10px] btn-editorial-secondary text-[13px] inline-flex items-center gap-2"
            >
              GitHub @ikykalok
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-[10px] btn-editorial-secondary text-[13px] inline-flex items-center gap-2"
            >
              Instagram @ikyk.alok
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href={`${SOCIAL_LINKS.email}?subject=DROP%20Bug%20Report`}
            className="p-5 nb-card nb-card-hover flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-[8px] border border-[var(--edge)] bg-[var(--paper-2)] text-[var(--primary)] flex items-center justify-center">
                <Bug className="w-4 h-4" />
              </div>
              <div className="font-bold text-[14px]">Report a bug</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Found a browser edge case or broken tool? Send details and file format.
              </p>
            </div>
            <span className="text-[12.5px] font-bold text-[var(--primary)]">Email me →</span>
          </a>

          <a
            href={`${SOCIAL_LINKS.email}?subject=DROP%20Tool%20Request`}
            className="p-5 nb-card nb-card-hover flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-[8px] border border-[var(--edge)] bg-[var(--paper-2)] text-[var(--primary)] flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div className="font-bold text-[14px]">Request a tool</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Have a local-first utility you wish existed? Suggest it here.
              </p>
            </div>
            <span className="text-[12.5px] font-bold text-[var(--primary)]">Email me →</span>
          </a>

          <a
            href={SOCIAL_LINKS.x}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 nb-card nb-card-hover flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-[8px] border border-[var(--edge)] bg-[var(--paper-2)] text-[var(--primary)] flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="font-bold text-[14px]">Say hi</div>
              <p className="text-[12.5px] text-[var(--ink-2)]">
                Message @ikykAlok on X or @ikyk.alok on Instagram anytime.
              </p>
            </div>
            <span className="text-[12.5px] font-bold text-[var(--primary)]">Open X →</span>
          </a>
        </div>

        <div className="p-5 nb-card flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[8px] border border-[var(--edge)] bg-[var(--paper-2)] text-[var(--primary)] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-[14px]">100% Private by Design</div>
              <div className="text-[12.5px] text-[var(--ink-2)]">
                Your files never touch a server. Everything runs in your browser tab.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href={localizePath("/privacy/", locale)}
              className="h-9 px-3.5 rounded-[9px] btn-editorial-secondary text-[12.5px] inline-flex items-center"
            >
              {t.navigation.privacy}
            </Link>
            <a
              href={SOCIAL_LINKS.coffee}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3.5 rounded-[9px] btn-editorial-primary text-[12.5px] inline-flex items-center gap-1.5"
            >
              <Coffee className="w-3.5 h-3.5" />
              {t.navigation.buyMeCoffee}
            </a>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
