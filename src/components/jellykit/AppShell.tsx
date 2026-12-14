"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Coffee,
  Download,
  Globe,
  Home,
  LayoutGrid,
  Mail,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Star,
  Sun,
} from "lucide-react";
import {
  CATEGORIES,
  getCategoryById,
  getToolBySlug,
  type CategoryId,
} from "@/lib/catalog";
import { extractLocaleFromPath, formatTemplate, LOCALES, localizePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useApp } from "./AppContext";
import { CategoryIcon, DropLogo } from "./CategoryIcon";
import { CommandPalette } from "./CommandPalette";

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
}: {
  children: React.ReactNode;
  breadcrumb?: React.ReactNode;
  headerActions?: React.ReactNode;
}) {
  const pathname = usePathname();
  const { locale, t, settings, updateSettings, setLocaleAndNavigate, setSearchOpen } = useApp();
  const lp = (path: string) => localizePath(path, locale);
  const { basePath } = extractLocaleFromPath(pathname);
  const [expandedCat, setExpandedCat] = useState<CategoryId | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [browseSheetOpen, setBrowseSheetOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const sidebarExpanded = settings.sidebarExpanded;

  useEffect(() => {
    const seg = pathname.split("/").filter(Boolean)[0];
    if (seg && CATEGORIES.some((c) => c.id === seg)) {
      setExpandedCat(seg as CategoryId);
    }
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const currentLocale =
    LOCALES.find((l) => l.code === settings.locale) ?? LOCALES[0];

  const isDark =
    settings.theme === "dark" ||
    (settings.theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  const toggleTheme = () => {
    updateSettings({ theme: isDark ? "light" : "dark" });
  };

  return (
    <div className="min-h-screen flex bg-[var(--paper)] text-[var(--ink)]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col shrink-0 sticky top-0 h-screen border-r-2 border-[var(--edge)] bg-[var(--paper-2)] transition-[width] duration-200 ease-[var(--ease)] z-30",
          sidebarExpanded ? "w-[248px]" : "w-[70px]"
        )}
      >
        {/* Top brand row */}
        <div className="h-[60px] px-3.5 flex items-center justify-between border-b-2 border-[var(--edge)]">
          <Link
            href="/"
            className="flex items-center gap-2.5 min-w-0 font-black tracking-[-0.03em] text-[18px]"
          >
            <DropLogo size={26} />
            {sidebarExpanded && <span className="truncate">DROP</span>}
          </Link>
          <button
            type="button"
            onClick={() =>
              updateSettings({ sidebarExpanded: !sidebarExpanded })
            }
            aria-label={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
            className="p-1.5 rounded-[var(--r-sm)] text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--hover)] cursor-pointer"
          >
            {sidebarExpanded ? (
              <PanelLeftClose className="w-4 h-4" />
            ) : (
              <PanelLeftOpen className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Search trigger */}
        <div className="p-3 pb-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className={cn(
              "w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--yellow)]/40 transition-colors cursor-pointer",
              !sidebarExpanded && "justify-center px-0"
            )}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Search className="w-3.5 h-3.5 text-[var(--ink)] shrink-0" />
              {sidebarExpanded && (
                <span className="truncate text-left leading-tight">
                  {t.navigation.searchEverything}
                </span>
              )}
            </span>
            {sidebarExpanded && (
              <span className="flex items-center gap-1 shrink-0">
                <span className="kbd">Ctrl</span>
                <span className="kbd">K</span>
              </span>
            )}
          </button>
        </div>

        {/* Primary nav */}
        <nav className="px-2.5 space-y-1">
          <SidebarNavLink
            href={lp("/")}
            active={basePath === "/"}
            expanded={sidebarExpanded}
            icon={<Home className="w-4 h-4" />}
            label={t.navigation.home}
          />
          <SidebarNavLink
            href={lp("/recent/")}
            active={basePath.startsWith("/recent")}
            expanded={sidebarExpanded}
            icon={<Clock className="w-4 h-4" />}
            label={t.navigation.recent}
          />
          <SidebarNavLink
            href={lp("/favorites/")}
            active={basePath.startsWith("/favorites")}
            expanded={sidebarExpanded}
            icon={<Star className="w-4 h-4" />}
            label={t.navigation.favorites}
          />
        </nav>

        {/* Scrollable Tools Categories */}
        <div className="mt-4 px-2.5 flex-1 overflow-y-auto pb-3">
          {sidebarExpanded && (
            <div className="px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
              {t.navigation.tools}
            </div>
          )}
          <div className="space-y-0.5">
            {CATEGORIES.map((cat) => {
              const isCurrent =
                pathname === `/${cat.id}` || pathname === `/${cat.id}/`;
              const isOpen = expandedCat === cat.id;
              return (
                <div key={cat.id} data-cat={cat.id}>
                  <div
                    className={cn(
                      "flex items-center rounded-[var(--r)] transition-colors border-2",
                      isCurrent || isOpen
                        ? "bg-[var(--cat-tint)] border-[var(--edge-strong)] text-[var(--ink)]"
                        : "border-transparent text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
                    )}
                  >
                    <Link
                      href={`/${cat.id}/`}
                      className={cn(
                        "flex-1 flex items-center gap-2.5 px-2 py-1.5 min-w-0 text-[13px] font-bold",
                        !sidebarExpanded && "justify-center px-0"
                      )}
                      title={cat.shortName}
                    >
                      <CategoryIcon category={cat.id} size="xs" />
                      {sidebarExpanded && (
                        <span className="truncate">{cat.shortName}</span>
                      )}
                    </Link>
                    {sidebarExpanded && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCat(isOpen ? null : cat.id)
                        }
                        aria-label={`Toggle ${cat.shortName}`}
                        className="flex items-center gap-1 pr-2 py-1.5 text-[11.5px] font-mono font-bold text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
                      >
                        <span className="tabular-nums">{cat.count}</span>
                        {isOpen ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  {sidebarExpanded && isOpen && (
                    <div className="ml-4 pl-3 mt-1 mb-1.5 border-l-2 border-[var(--edge)] space-y-0.5">
                      {cat.featured.map((slug) => {
                        const tool = getToolBySlug(slug);
                        if (!tool) return null;
                        const activeTool =
                          pathname === `/tools/${slug}` ||
                          pathname === `/tools/${slug}/`;
                        return (
                          <Link
                            key={slug}
                            href={`/tools/${slug}/`}
                            className={cn(
                              "block px-2.5 py-1.5 rounded-[var(--r-sm)] text-[12.5px] truncate transition-colors",
                              activeTool
                                ? "bg-[var(--yellow)] text-[#141414] border-2 border-[var(--edge-strong)] font-bold"
                                : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)] font-medium"
                            )}
                          >
                            {tool.name}
                          </Link>
                        );
                      })}
                      <Link
                        href={`/${cat.id}/`}
                        className="block px-2.5 py-1 text-[12px] font-bold text-[var(--ink-2)] hover:text-[var(--ink)]"
                      >
                        All {cat.count} →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA + links */}
        <div className="p-3 border-t-2 border-[var(--edge)] space-y-2.5">
          <a
            href={SOCIAL_LINKS.coffee}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "w-full flex items-center justify-center gap-2 py-2 px-3 rounded-[var(--r)] bg-[var(--yellow)] text-[#141414] font-bold text-[13px] tactile cursor-pointer",
              !sidebarExpanded && "px-0"
            )}
            title={t.navigation.buyMeCoffee}
          >
            <Coffee className="w-4 h-4 shrink-0" />
            {sidebarExpanded && <span>{t.navigation.buyMeCoffee}</span>}
          </a>
          {sidebarExpanded && (
            <div className="flex items-center justify-between px-1 text-[11.5px] font-semibold text-[var(--ink-3)]">
              <Link href={lp("/contact/")} className="hover:text-[var(--ink)]">
                {t.navigation.contact}
              </Link>
              <Link href={lp("/privacy/")} className="hover:text-[var(--ink)]">
                {t.navigation.privacy}
              </Link>
              <Link href={lp("/settings/")} className="hover:text-[var(--ink)]">
                {t.navigation.settings}
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Desktop Header */}
        <header className="hidden lg:flex h-[60px] sticky top-0 z-20 items-center justify-between px-6 border-b-2 border-[var(--edge)] bg-[var(--paper)]/95 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            {breadcrumb ?? (
              <div className="flex items-center gap-3 text-[13px]">
                <span className="font-bold text-[var(--ink)]">
                  {t.navigation.dashboard}
                </span>
                <span className="text-[var(--ink-4)]">|</span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] font-medium cursor-pointer"
                >
                  <span className="kbd">Ctrl</span>
                  <span className="kbd">K</span>
                  <span>search</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {headerActions}

            {/* Language Selector */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                className="h-8 px-2.5 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] flex items-center gap-1.5 text-[12px] font-bold cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{currentLocale.label}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-1.5 w-[220px] max-h-[340px] overflow-y-auto rounded-[var(--r)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh-lg)] p-1.5 z-50 animate-pop-in">
                  {LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => {
                        setLocaleAndNavigate(loc.code);
                        setLangOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center justify-between px-2.5 py-1.5 rounded-[var(--r-sm)] text-[12.5px] cursor-pointer",
                        loc.code === settings.locale
                          ? "bg-[var(--yellow)] font-bold text-[#141414]"
                          : "text-[var(--ink-2)] hover:bg-[var(--hover)]"
                      )}
                    >
                      <span>{loc.nativeName}</span>
                      <span className="text-[11px] font-mono text-[var(--ink-3)]">
                        {loc.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Local Pill */}
            <Link
              href={lp("/privacy/")}
              className="h-8 px-3 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--mint)] text-[#141414] flex items-center gap-1.5 text-[12px] font-bold"
              title="All processing happens locally in this browser"
            >
              <span className="w-2 h-2 rounded-full bg-[#137a4b] border border-[#141414]" />
              <span>{t.common.localBadge}</span>
            </Link>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Settings */}
            <Link
              href={lp("/settings/")}
              aria-label="Settings"
              className="w-8 h-8 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--paper-2)] flex items-center justify-center text-[var(--ink)]"
            >
              <Settings className="w-4 h-4" />
            </Link>

            {/* Download Center CTA */}
            <Link
              href={lp("/download/")}
              className="h-8 px-3 rounded-[var(--r-sm)] bg-[var(--yellow)] text-[#141414] flex items-center gap-1.5 text-[12px] font-extrabold tactile"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{t.navigation.download}</span>
            </Link>
          </div>
        </header>

        {/* Mobile Sticky Header */}
        <header className="flex lg:hidden h-[56px] sticky top-0 z-20 items-center justify-between px-4 border-b-2 border-[var(--edge)] bg-[var(--paper)]/95 backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2 font-black text-[16px] tracking-[-0.03em]">
            <DropLogo size={22} />
            <span>DROP</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <Link
              href={lp("/download/")}
              aria-label={t.navigation.download}
              className="h-8 px-2.5 rounded-[var(--r-sm)] bg-[var(--yellow)] text-[#141414] flex items-center gap-1.5 text-[12px] font-extrabold tactile"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:inline sm:inline">{t.navigation.download}</span>
            </Link>
            <Link
              href={lp("/privacy/")}
              className="h-8 px-2.5 rounded-[var(--r-sm)] bg-[var(--mint)] border-2 border-[var(--edge-strong)] text-[#141414] flex items-center gap-1.5 text-[12px] font-bold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#137a4b]" />
              {t.common.localBadge}
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink)]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href={SOCIAL_LINKS.coffee}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.navigation.buyMeCoffee}
              className="w-8 h-8 rounded-[var(--r-sm)] bg-[var(--yellow)] text-[#141414] flex items-center justify-center border-2 border-[var(--edge-strong)]"
            >
              <Coffee className="w-4 h-4" />
            </a>
            <Link
              href={lp("/contact/")}
              aria-label={t.navigation.contact}
              className="w-8 h-8 rounded-[var(--r-sm)] border-2 border-[var(--edge-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink)]"
            >
              <Mail className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 min-w-0 pb-24 lg:pb-0">{children}</main>

        {/* Footer */}
        <footer className="border-t-2 border-[var(--edge)] bg-[var(--paper-2)] px-6 py-8 mt-14 mb-16 lg:mb-0">
          <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/" className="inline-flex items-center gap-2 font-black text-[16px]">
                  <DropLogo size={22} />
                  <span>DROP.</span>
                </Link>
                <span className="text-[13px] font-medium text-[var(--ink-2)]">
                  Nothing leaves your device.
                </span>
                <a
                  href={SOCIAL_LINKS.coffee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--r-sm)] bg-[var(--yellow)] text-[#141414] text-[12.5px] font-bold tactile"
                >
                  <Coffee className="w-3.5 h-3.5" />
                  {t.navigation.buyMeCoffee}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] font-semibold text-[var(--ink-2)]">
                <Link href="/tools/" className="hover:underline font-bold text-[var(--ink)]">
                  All Tools
                </Link>
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    href={lp(`/${c.id}/`)}
                    className="hover:underline"
                  >
                    {c.shortName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--line-mid)] text-[12.5px] text-[var(--ink-2)] flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-bold text-[var(--ink)]">DROP</span>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium hover:text-[var(--ink)]"
              >
                X @ikykAlok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium hover:text-[var(--ink)]"
              >
                GitHub @ikykalok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium hover:text-[var(--ink)]"
              >
                Instagram @ikyk.alok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.email}
                className="underline font-medium hover:text-[var(--ink)]"
              >
                {SOCIAL_LINKS.emailText}
              </a>
              <span>·</span>
              <Link href={lp("/contact/")} className="underline font-medium hover:text-[var(--ink)]">
                {t.navigation.contact}
              </Link>
              <span>·</span>
              <Link href={lp("/privacy/")} className="underline font-medium hover:text-[var(--ink)]">
                {t.navigation.privacy}
              </Link>
              <span>·</span>
              <Link href={lp("/download/")} className="underline font-medium hover:text-[var(--ink)]">
                {t.navigation.download}
              </Link>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile 5-slot Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-[66px] border-t-2 border-[var(--edge-strong)] bg-[var(--surface)]/95 backdrop-blur-md grid grid-cols-5 items-center px-2">
        <Link
          href={lp("/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] py-1 rounded-full transition-colors",
            basePath === "/"
              ? "bg-[var(--yellow)] text-[#171717] border-2 border-[var(--edge-strong)] shadow-[var(--sh-sm)] font-extrabold"
              : "text-[var(--ink-3)] font-semibold"
          )}
        >
          <Home className="w-4 h-4" />
          <span>{t.navigation.home}</span>
        </Link>
        <button
          type="button"
          onClick={() => setBrowseSheetOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[var(--ink-3)] cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>{t.navigation.browse}</span>
        </button>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t.navigation.search}
            className="w-12 h-12 -mt-4 rounded-full bg-[var(--yellow)] text-[#171717] flex items-center justify-center tactile-primary cursor-pointer"
          >
            <Search className="w-5 h-5 stroke-[2.25]" />
          </button>
        </div>
        <Link
          href={lp("/recent/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] py-1 rounded-full transition-colors",
            basePath.startsWith("/recent")
              ? "bg-[var(--yellow)] text-[#171717] border-2 border-[var(--edge-strong)] shadow-[var(--sh-sm)] font-extrabold"
              : "text-[var(--ink-3)] font-semibold"
          )}
        >
          <Clock className="w-4 h-4" />
          <span>{t.navigation.recent}</span>
        </Link>
        <Link
          href={lp("/settings/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] py-1 rounded-full transition-colors",
            basePath.startsWith("/settings")
              ? "bg-[var(--yellow)] text-[#171717] border-2 border-[var(--edge-strong)] shadow-[var(--sh-sm)] font-extrabold"
              : "text-[var(--ink-3)] font-semibold"
          )}
        >
          <Settings className="w-4 h-4" />
          <span>{t.navigation.settings}</span>
        </Link>
      </nav>

      {/* Mobile Browse Categories Sheet */}
      {browseSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 flex items-end animate-fade-in"
          onClick={() => setBrowseSheetOpen(false)}
        >
          <div
            className="w-full max-h-[80vh] overflow-y-auto rounded-t-[20px] border-t-2 border-[var(--edge-strong)] bg-[var(--surface)] p-4 animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-black text-[15px]">{t.navigation.categories}</span>
              <button
                type="button"
                onClick={() => setBrowseSheetOpen(false)}
                className="text-xs font-bold text-[var(--ink)] px-2.5 py-1 rounded-[var(--r-sm)] border-2 border-[var(--edge)] bg-[var(--paper-2)]"
              >
                {t.common.close}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => {
                const catShort =
                  (t.categories as Record<string, string>)[`${cat.id}_short`] ??
                  cat.shortName;
                return (
                  <Link
                    key={cat.id}
                    href={lp(`/${cat.id}/`)}
                    onClick={() => setBrowseSheetOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-[var(--r)] border-2 border-[var(--edge)] bg-[var(--paper)]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CategoryIcon category={cat.id} size="sm" />
                      <span className="text-[13px] font-bold truncate">
                        {catShort}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono font-bold text-[var(--ink-3)] tabular-nums">
                      {cat.count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <CommandPalette />
    </div>
  );
}

function SidebarNavLink({
  href,
  active,
  expanded,
  icon,
  label,
}: {
  href: string;
  active: boolean;
  expanded: boolean;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      title={label}
      className={cn(
        "flex items-center gap-2.5 px-2.5 py-2 rounded-[var(--r)] text-[13.5px] font-bold transition-colors border-2",
        active
          ? "bg-[var(--yellow)] text-[#141414] border-[var(--edge-strong)] shadow-[var(--sh-sm)]"
          : "border-transparent text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]",
        !expanded && "justify-center px-0"
      )}
    >
      {icon}
      {expanded && <span className="truncate">{label}</span>}
    </Link>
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
      <Link href={localizePath(`/${cat.id}/`, locale)} className="font-bold hover:underline">
        {catName}
      </Link>
      <span className="text-[var(--ink-4)]">·</span>
      <span className="text-[var(--ink-3)] font-medium">
        {formatTemplate(t.common.toolsCount, { count: cat.count })}
      </span>
    </div>
  );
}
