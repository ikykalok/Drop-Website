"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock,
  Coffee,
  Download,
  Search,
  Settings,
  ShieldCheck,
  Star,
} from "lucide-react";
import { CATEGORIES, getCategoryById, type CategoryId } from "@/lib/catalog";
import { extractLocaleFromPath, formatTemplate, localizePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useApp } from "./AppContext";
import { CategoryIcon, DropLogo } from "./CategoryIcon";
import { CommandPalette } from "./CommandPalette";
import { LanguageSelector } from "./LanguageSelector";

export const SOCIAL_LINKS = {
  coffee: "https://buymeacoffee.com/ikyk",
  email: "mailto:Kanufreefire07@gmail.com",
  emailText: "Kanufreefire07@gmail.com",
  x: "https://x.com/ikykAlok",
  github: "https://github.com/ikykalok",
  instagram: "https://www.instagram.com/ikyk.alok?gwpx=cjUxZzU1MTVwaTVz",
};

export function AppShell({
  children,
  breadcrumb,
  headerActions,
  isHeroPage = false,
}: {
  children: React.ReactNode;
  breadcrumb?: React.ReactNode;
  headerActions?: React.ReactNode;
  isHeroPage?: boolean;
}) {
  const pathname = usePathname();
  const { locale, t, settings, updateSettings, setSearchOpen } = useApp();
  const lp = (path: string) => localizePath(path, locale);
  const { basePath } = extractLocaleFromPath(pathname);

  const [menuOpen, setMenuOpen] = useState(false);
  const [navDark, setNavDark] = useState<boolean>(isHeroPage);
  const navRef = useRef<HTMLElement>(null);

  const updateNavContrast = useCallback(() => {
    if (typeof window === "undefined") return;
    const isNight = document.documentElement.classList.contains("dark");
    if (!isHeroPage) {
      setNavDark(isNight);
      return;
    }
    const curtain = document.querySelector<HTMLElement>(".zk-curtain");
    if (curtain) {
      const curtainTop = curtain.getBoundingClientRect().top;
      const bandThreshold = window.innerWidth >= 1100 ? 210 : 130;
      if (curtainTop <= bandThreshold) {
        setNavDark(isNight);
        return;
      }
    }
    setNavDark(true);
  }, [isHeroPage]);

  useEffect(() => {
    let raf = 0;
    let lastSample = 0;
    const schedule = () => {
      const now = performance.now();
      if (now - lastSample < 55) return;
      lastSample = now;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        updateNavContrast();
      });
    };
    const initTimer = requestAnimationFrame(updateNavContrast);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(initTimer);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [updateNavContrast, settings.theme]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const currentlyDark =
      typeof document !== "undefined" &&
      document.documentElement.getAttribute("data-theme") === "dark";
    const nextTheme = currentlyDark ? "light" : "dark";
    const apply = () => {
      updateSettings({ theme: nextTheme });
      requestAnimationFrame(updateNavContrast);
    };
    if (
      typeof document !== "undefined" &&
      "startViewTransition" in document &&
      typeof document.startViewTransition === "function"
    ) {
      (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(apply);
    } else {
      apply();
    }
  };

  const isToolsHome = basePath === "/";
  const isCategories =
    basePath.startsWith("/tools") ||
    CATEGORIES.some((c) => basePath === `/${c.id}` || basePath === `/${c.id}/`);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      {/* Floating Frosted-Glass Pill Navbar (zainabkabira.com architecture) */}
      <nav
        ref={navRef}
        id="zk-nav"
        aria-label="Primary navigation"
        className={cn(navDark ? "nav-on-dark" : "nav-on-light")}
      >
        {/* Top-Left Corner Badge (replaces location pin) */}
        <div className="zk-nav-side">
          <Link
            href={lp("/privacy/")}
            className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
            title="All tools process locally in your browser"
          >
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-[var(--c-gold)] shrink-0 shadow-[0_0_8px_rgba(255,218,63,0.65)]"
            />
            <span>100% BROWSER-LOCAL</span>
          </Link>
        </div>

        {/* Center Floating Glass Pill */}
        <div className="zk-nav-pill">
          {/* Left Circular GitHub Profile Avatar -> https://github.com/ikykalok */}
          <div className="zk-nav-avatar-wrap shrink-0 flex items-center">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub — @ikykalok"
              aria-label="GitHub — @ikykalok"
              className="zk-nav-avatar"
            >
              <img src="/sky/github-avatar.webp" alt="@ikykalok" width={40} height={40} />
            </a>
          </div>

          <div className="zk-nav-links">
            <Link
              href={lp("/")}
              className={cn("zk-nav-link zk-nav-desktop-only", isToolsHome && "active")}
            >
              {t.navigation.tools}
            </Link>
            <Link
              href={lp("/tools/")}
              className={cn("zk-nav-link zk-nav-desktop-only", isCategories && "active")}
            >
              {t.navigation.categories}
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="zk-nav-link zk-nav-desktop-only inline-flex items-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5 opacity-80" strokeWidth={1.75} />
              <span>{t.navigation.search}</span>
            </button>

            <div className="shrink-0 flex items-center">
              <LanguageSelector compact pill />
            </div>

            {/* High-Contrast White Pill CTA -> Download Center */}
            <Link
              href={lp("/download/")}
              aria-label="Download App"
              className="zk-nav-cta"
            >
              <Download className="w-4 h-4 shrink-0" strokeWidth={1.9} />
              <span className="zk-nav-cta-label">Download App</span>
            </Link>

            {/* Mobile Hamburger Morph -> Overlay */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? t.common.close : "Open menu"}
              aria-expanded={menuOpen}
              className="zk-nav-burger"
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Top-Right Compact (– / Search) + Sun/Moon Theme Switcher */}
        <div className="zk-nav-side right">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t.navigation.search}
            title={`${t.navigation.search} (Ctrl+K)`}
            className="zk-disc-btn"
          >
            <Search className="w-3.5 h-3.5 sm:hidden" strokeWidth={1.9} aria-hidden="true" />
            <span className="hidden sm:block w-3.5 h-[1.5px] bg-current rounded-full" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle day / night theme"
            title="Toggle day / night theme"
            className="zk-disc-btn"
          >
            <svg className="zk-toggle-ico zk-ico-sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" fill="currentColor" />
              <g fill="currentColor">
                <circle cx="12" cy="3.6" r="1.15" />
                <circle cx="12" cy="20.4" r="1.15" />
                <circle cx="3.6" cy="12" r="1.15" />
                <circle cx="20.4" cy="12" r="1.15" />
                <circle cx="6.1" cy="6.1" r="1.15" />
                <circle cx="17.9" cy="6.1" r="1.15" />
                <circle cx="6.1" cy="17.9" r="1.15" />
                <circle cx="17.9" cy="17.9" r="1.15" />
              </g>
            </svg>
            <svg className="zk-toggle-ico zk-ico-moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 14.2A8 8 0 1 1 10.3 4.2a6.4 6.4 0 0 0 9.7 10z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Sky Menu Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn("zk-menu-overlay", menuOpen && "open")}
      >
        <ul className="space-y-1">
          <li>
            <Link
              href={lp("/")}
              onClick={() => setMenuOpen(false)}
              className="zk-menu-link"
            >
              <span className="num">01</span>
              <span className="word">{t.navigation.tools}</span>
            </Link>
          </li>
          <li>
            <Link
              href={lp("/tools/")}
              onClick={() => setMenuOpen(false)}
              className="zk-menu-link"
            >
              <span className="num">02</span>
              <span className="word">{t.navigation.categories}</span>
            </Link>
          </li>
          <li>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="zk-menu-link cursor-pointer text-start"
            >
              <span className="num">03</span>
              <span className="word">{t.navigation.search}</span>
            </button>
          </li>
          <li>
            <Link
              href={lp("/download/")}
              onClick={() => setMenuOpen(false)}
              className="zk-menu-link"
            >
              <span className="num">04</span>
              <span className="word">Download App</span>
            </Link>
          </li>
        </ul>

        <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap gap-3 text-[13px] font-mono text-white/85">
          <Link href={lp("/favorites/")} onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-1.5 hover:text-white">
            <Star className="w-3.5 h-3.5" />
            {t.navigation.favorites}
          </Link>
          <span>·</span>
          <Link href={lp("/recent/")} onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-1.5 hover:text-white">
            <Clock className="w-3.5 h-3.5" />
            {t.navigation.recent}
          </Link>
          <span>·</span>
          <Link href={lp("/settings/")} onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-1.5 hover:text-white">
            <Settings className="w-3.5 h-3.5" />
            {t.navigation.settings}
          </Link>
          <span>·</span>
          <Link href={lp("/privacy/")} onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-1.5 hover:text-white">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.navigation.privacy}
          </Link>
          <span>·</span>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            GitHub @ikykalok ↗
          </a>
        </div>
      </div>

      {/* Main Content Area */}
      <main
        className={cn(
          "flex-1 min-w-0",
          isHeroPage ? "overflow-visible" : "pt-[86px] sm:pt-[94px] overflow-x-clip"
        )}
      >
        {!isHeroPage && (breadcrumb || headerActions) && (
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-1 pb-2 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">{breadcrumb}</div>
            <div className="flex items-center gap-2">
              {headerActions}
              <Link
                href={lp("/recent/")}
                className="h-8 px-3 rounded-full border border-[var(--edge)] bg-[var(--surface)] hover:bg-[var(--surface-2)] text-[12px] font-medium text-[var(--ink-2)] inline-flex items-center gap-1.5 transition-colors"
              >
                <Clock className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.navigation.recent}</span>
              </Link>
              <Link
                href={lp("/favorites/")}
                className="h-8 px-3 rounded-full border border-[var(--edge)] bg-[var(--surface)] hover:bg-[var(--surface-2)] text-[12px] font-medium text-[var(--ink-2)] inline-flex items-center gap-1.5 transition-colors"
              >
                <Star className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.navigation.favorites}</span>
              </Link>
              <Link
                href={lp("/settings/")}
                aria-label={t.navigation.settings}
                className="w-8 h-8 rounded-full border border-[var(--edge)] bg-[var(--surface)] hover:bg-[var(--surface-2)] text-[var(--ink-2)] inline-flex items-center justify-center transition-colors"
              >
                <Settings className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {children}
      </main>

      {/* Editorial Wavy Crest Footer (zainabkabira.com palette & crest) */}
      <footer className="relative z-10 bg-[var(--paper-2)] text-[var(--ink)] mt-28 pt-12 pb-12 px-6">
        <div className="zk-ft-wavy" aria-hidden="true" />

        <div className="max-w-[1200px] mx-auto space-y-10 relative z-[2]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--edge-strong)]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <DropLogo size={28} />
                <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
                  DROP · 548+ Local Browser Tools
                </span>
              </div>
              <h2 className="display-editorial text-[34px] sm:text-[46px] text-[var(--ink)]">
                Nothing leaves your device.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={lp("/download/")}
                className="h-10 px-5 rounded-full btn-editorial-primary text-[13.5px] inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download App</span>
              </Link>
              <a
                href={SOCIAL_LINKS.coffee}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-full btn-editorial-secondary text-[13.5px] inline-flex items-center gap-2"
              >
                <Coffee className="w-4 h-4 text-[var(--primary)]" strokeWidth={1.75} />
                <span>{t.navigation.buyMeCoffee}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[var(--ink-2)]">
            <Link href={lp("/tools/")} className="font-semibold text-[var(--ink)] hover:underline">
              All Tools
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={lp(`/${c.id}/`)}
                className="hover:text-[var(--ink)] transition-colors"
              >
                {c.shortName}
              </Link>
            ))}
          </div>

          <div className="pt-5 border-t border-[var(--edge)] text-[12.5px] text-[var(--ink-3)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-semibold text-[var(--ink)]">DROP</span>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--c-coral)] transition-colors"
              >
                X @ikykAlok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--c-coral)] transition-colors"
              >
                GitHub @ikykalok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--c-coral)] transition-colors"
              >
                Instagram @ikyk.alok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.email}
                className="hover:text-[var(--c-coral)] transition-colors"
              >
                {SOCIAL_LINKS.emailText}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href={lp("/recent/")} className="hover:text-[var(--ink)]">
                {t.navigation.recent}
              </Link>
              <Link href={lp("/favorites/")} className="hover:text-[var(--ink)]">
                {t.navigation.favorites}
              </Link>
              <Link href={lp("/settings/")} className="hover:text-[var(--ink)]">
                {t.navigation.settings}
              </Link>
              <Link href={lp("/contact/")} className="hover:text-[var(--ink)]">
                {t.navigation.contact}
              </Link>
              <Link href={lp("/privacy/")} className="hover:text-[var(--ink)]">
                {t.navigation.privacy}
              </Link>
              <Link href={lp("/download/")} className="hover:text-[var(--ink)]">
                {t.navigation.download}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <CommandPalette />
    </div>
  );
}

export function CategoryBreadCrumb({ categoryId }: { categoryId: CategoryId }) {
  const { locale, t } = useApp();
  const cat = getCategoryById(categoryId);
  if (!cat) return null;
  const catName =
    (t.categories as Record<string, string>)[`${cat.id}_name`] ?? cat.name;
  return (
    <div className="flex items-center gap-2.5 text-[13px]">
      <CategoryIcon category={categoryId} size="sm" />
      <Link
        href={localizePath(`/${cat.id}/`, locale)}
        className="font-medium hover:text-[var(--primary)] hover:underline"
      >
        {catName}
      </Link>
      <span className="text-[var(--ink-4)]">·</span>
      <span className="font-mono text-[12px] text-[var(--ink-3)] tabular-nums">
        {formatTemplate(t.common.toolsCount, { count: cat.count })}
      </span>
    </div>
  );
}
