"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Download, Smartphone } from "lucide-react";
import { formatBytes } from "@/lib/storage";
import type { ApkReleaseResponse } from "@/app/api/apk-release/route";
import { DropLogo } from "./CategoryIcon";

export function DownloadAppSection() {
  const [release, setRelease] = useState<ApkReleaseResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/apk-release/")
      .then((res) => res.json() as Promise<ApkReleaseResponse>)
      .then((data) => {
        if (!cancelled) {
          setRelease(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRelease({
            status: "unavailable",
            version: null,
            tag: null,
            releaseName: null,
            publishedAt: null,
            releaseUrl: "https://github.com/ikykalok/Drop-App/releases",
            apk: null,
            message: "Unable to load release status.",
          });
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const isAvailable = release?.status === "available" && release.apk;
  const formattedDate = release?.publishedAt
    ? new Date(release.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <section
      id="download-app"
      aria-labelledby="download-app-heading"
      className="rounded-[var(--r-lg)] border border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh)] p-6 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-4 max-w-[580px]">
          <div className="eyebrow-rule">Android App</div>

          <div className="flex items-center gap-3.5">
            <DropLogo size={42} />
            <div>
              <h2
                id="download-app-heading"
                className="headline text-[24px] sm:text-[28px] text-[var(--ink)]"
              >
                DROP for Android
              </h2>
              <p className="text-[13px] text-[var(--ink-3)] font-medium">
                Local-first file tools packaged for mobile
              </p>
            </div>
          </div>

          <p className="text-[14.5px] text-[var(--ink-2)] leading-relaxed">
            Install the official DROP Android APK to keep the same private, browser-local utilities on your phone. Releases are fetched automatically from the Drop-App repository.
          </p>

          {loading ? (
            <div className="flex items-center gap-2 text-[12.5px] text-[var(--ink-3)]">
              <span className="h-4 w-28 rounded bg-[var(--surface-2)] animate-pulse inline-block" />
              <span className="h-4 w-20 rounded bg-[var(--surface-2)] animate-pulse inline-block" />
            </div>
          ) : isAvailable && release.apk ? (
            <div className="flex flex-wrap items-center gap-2.5 text-[12.5px]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--sage-muted)]/18 border border-[var(--sage-muted)]/40 text-[var(--sage-deep)] font-semibold">
                Version {release.version ?? release.tag}
              </span>
              {release.apk.size > 0 && (
                <span className="font-mono text-[var(--ink-3)] tabular-nums">
                  {formatBytes(release.apk.size)}
                </span>
              )}
              {formattedDate && (
                <span className="text-[var(--ink-3)]">· Released {formattedDate}</span>
              )}
              <span className="font-mono text-[11.5px] text-[var(--ink-3)] truncate max-w-[240px]">
                {release.apk.name}
              </span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[12.5px] font-medium text-[var(--ink-2)]">
              <Smartphone className="w-3.5 h-3.5 text-[var(--sage-muted)]" />
              <span>
                {release?.status === "coming_soon"
                  ? "Coming Soon — First APK release is in preparation"
                  : release?.status === "no_apk"
                    ? `Release ${release.tag ?? ""} published — APK upload pending`
                    : release?.message ?? "Release status unavailable"}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {loading ? (
            <div className="h-11 w-40 rounded-full bg-[var(--surface-2)] animate-pulse" />
          ) : isAvailable && release.apk ? (
            <a
              href={release.apk.downloadUrl}
              download={release.apk.name}
              className="h-11 px-6 rounded-full bg-[var(--sage-deep)] text-[#f4f5e6] font-semibold text-[13.5px] inline-flex items-center gap-2 tactile-primary"
            >
              <Download className="w-4 h-4" />
              <span>Download APK</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="h-11 px-6 rounded-full border border-[var(--edge-strong)] bg-[var(--paper-2)] text-[var(--ink-3)] font-semibold text-[13.5px] inline-flex items-center gap-2 select-none"
            >
              <Smartphone className="w-4 h-4" />
              <span>Coming Soon</span>
            </span>
          )}

          <a
            href={release?.releaseUrl ?? "https://github.com/ikykalok/Drop-App/releases"}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-full border border-[var(--edge-strong)] bg-[var(--field)] hover:bg-[var(--paper-2)] text-[var(--ink)] font-medium text-[13.5px] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>GitHub Releases</span>
            <ArrowUpRight className="w-4 h-4 text-[var(--ink-3)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
