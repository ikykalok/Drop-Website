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
import { GlassNavbar } from "@/components/ui/glass";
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
    const seg = basePath.split("/").filter(Boolean)[0];
    if (seg && CATEGORIES.some((c) => c.id === seg)) {
      setExpandedCat(seg as CategoryId);
    }
  }, [basePath]);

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

  const navItems = [
    { label: t.navigation.home, href: lp("/"), active: basePath === "/" },
    {
      label: t.navigation.tools,
      href: lp("/tools/"),
      active: basePath.startsWith("/tools"),
    },
    {
      label: t.navigation.download,
      href: lp("/download/"),
      active: basePath.startsWith("/download"),
    },
    {
      label: t.navigation.privacy,
      href: lp("/privacy/"),
      active: basePath.startsWith("/privacy"),
    },
  ];

  return (
    <div className="min-h-screen flex text-[var(--ink)]">
      {/* Desktop Frosted Liquid Glass Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col shrink-0 sticky top-0 h-screen border-r border-[var(--edge)] bg-[var(--surface)] backdrop-blur-2xl shadow-[4px_0_24px_rgba(23,43,69,0.04)] transition-[width] duration-200 ease-[var(--ease)] z-30",
          sidebarExpanded ? "w-[256px]" : "w-[74px]"
        )}
      >
        {/* Top brand row */}
        <div className="h-[64px] px-4 flex items-center justify-between border-b border-[var(--line-soft)]">
          <Link
            href={lp("/")}
            className="flex items-center gap-2.5 min-w-0 font-bold tracking-[-0.03em] text-[18px] text-[var(--ink)]"
          >
            <DropLogo size={28} />
            {sidebarExpanded && (
              <span className="truncate font-[family-name:var(--font-display)]">DROP</span>
            )}
          </Link>
          <button
            type="button"
            onClick={() =>
              updateSettings({ sidebarExpanded: !sidebarExpanded })
            }
            aria-label={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
            className="p-1.5 rounded-[10px] text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--hover)] transition-colors cursor-pointer"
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
              "w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[14px] border border-[var(--edge)] bg-[var(--field)] backdrop-blur-md text-[13px] font-medium text-[var(--ink-2)] hover:bg-[var(--surface-strong)] hover:text-[var(--ink)] shadow-[var(--sh-sm)] transition-all cursor-pointer",
              !sidebarExpanded && "justify-center px-0"
            )}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Search className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              {sidebarExpanded && (
                <span className="truncate text-left leading-tight">
                  {t.navigation.searchEverything}
                </span>
              )}
            </span>
            {sidebarExpanded && (
              <span className="flex items-center gap-1 shrink-0" dir="ltr">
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
            <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
              {t.navigation.tools}
            </div>
          )}
          <div className="space-y-0.5">
            {CATEGORIES.map((cat) => {
              const catShort =
                (t.categories as Record<string, string>)[`${cat.id}_short`] ??
                cat.shortName;
              const isCurrent = basePath === `/${cat.id}/`;
              const isOpen = expandedCat === cat.id;
              return (
                <div key={cat.id} data-cat={cat.id}>
                  <div
                    className={cn(
                      "flex items-center rounded-[12px] transition-all border",
                      isCurrent || isOpen
                        ? "bg-[var(--surface-strong)] border-[var(--edge)] text-[var(--ink)] shadow-[var(--sh-sm)]"
                        : "border-transparent text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
                    )}
                  >
                    <Link
                      href={lp(`/${cat.id}/`)}
                      className={cn(
                        "flex-1 flex items-center gap-2.5 px-2.5 py-1.5 min-w-0 text-[13px] font-semibold",
                        !sidebarExpanded && "justify-center px-0"
                      )}
                      title={catShort}
                    >
                      <CategoryIcon category={cat.id} size="xs" />
                      {sidebarExpanded && (
                        <span className="truncate">{catShort}</span>
                      )}
                    </Link>
                    {sidebarExpanded && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCat(isOpen ? null : cat.id)
                        }
                        aria-label={`Toggle ${catShort}`}
                        className="flex items-center gap-1 pr-2.5 py-1.5 text-[11.5px] font-mono font-semibold text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
                      >
                        <span className="tabular-nums">{cat.count}</span>
                        {isOpen ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 rtl-flip" />
                        )}
                      </button>
                    )}
                  </div>

                  {sidebarExpanded && isOpen && (
                    <div className="ms-4 ps-3 mt-1 mb-1.5 border-s border-[var(--line-mid)] space-y-0.5">
                      {cat.featured.map((slug) => {
                        const tool = getToolBySlug(slug);
                        if (!tool) return null;
                        const activeTool = basePath === `/tools/${slug}/`;
                        return (
                          <Link
                            key={slug}
                            href={lp(`/tools/${slug}/`)}
                            className={cn(
                              "block px-2.5 py-1.5 rounded-[10px] text-[12.5px] truncate transition-colors",
                              activeTool
                                ? "bg-[var(--accent)]/14 text-[var(--accent)] font-semibold"
                                : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)] font-medium"
                            )}
                          >
                            {tool.name}
                          </Link>
                        );
                      })}
                      <Link
                        href={lp(`/${cat.id}/`)}
                        className="block px-2.5 py-1 text-[12px] font-semibold text-[var(--accent)] hover:underline"
                      >
                        {formatTemplate(t.common.allToolsLink, {
                          count: cat.count,
                          category: catShort,
                        })}{" "}
                        →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA + links */}
        <div className="p-3 border-t border-[var(--line-soft)] space-y-2.5">
          <a
            href={SOCIAL_LINKS.coffee}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "w-full flex items-center justify-center gap-2 py-2 px-3 rounded-[14px] bg-[var(--surface-strong)] border border-[var(--edge)] text-[var(--ink)] font-semibold text-[13px] tactile cursor-pointer",
              !sidebarExpanded && "px-0"
            )}
            title={t.navigation.buyMeCoffee}
          >
            <Coffee className="w-4 h-4 shrink-0 text-[var(--accent)]" />
            {sidebarExpanded && <span>{t.navigation.buyMeCoffee}</span>}
          </a>
          {sidebarExpanded && (
            <div className="flex items-center justify-between px-1 text-[11.5px] font-medium text-[var(--ink-3)]">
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
        {/* Desktop Floating Liquid Glass Header */}
        <header className="hidden lg:flex h-[68px] sticky top-0 z-20 items-center justify-between gap-4 px-6 border-b border-[var(--line-soft)] bg-[var(--paper)]/65 backdrop-blur-xl">
          <div className="flex items-center gap-3 min-w-0">
            {breadcrumb ?? (
              <div className="flex items-center gap-3 text-[13px]">
                <span className="font-bold text-[var(--ink)]">
                  {t.navigation.dashboard}
                </span>
                <span className="text-[var(--ink-4)]">/</span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] font-medium cursor-pointer"
                >
                  <span className="kbd">Ctrl</span>
                  <span className="kbd">K</span>
                  <span>{t.navigation.search}</span>
                </button>
              </div>
            )}
          </div>

          {/* Floating Glass Capsule Navbar */}
          <div className="hidden xl:flex items-center justify-center">
            <GlassNavbar items={navItems} />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {headerActions}

            {/* Language Selector */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                className="h-9 px-3 rounded-full glass-pill hover:bg-[var(--surface-strong)] flex items-center gap-1.5 text-[12px] font-semibold text-[var(--ink)] cursor-pointer transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{currentLocale.label}</span>
                <ChevronDown className="w-3 h-3 text-[var(--ink-3)]" />
              </button>

              {langOpen && (
                <div className="absolute end-0 mt-2 w-[230px] max-h-[340px] overflow-y-auto rounded-[18px] glass-surface-strong p-1.5 z-50 animate-pop-in">
                  {LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => {
                        setLocaleAndNavigate(loc.code);
                        setLangOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-1.5 rounded-[10px] text-[12.5px] cursor-pointer transition-colors",
                        loc.code === settings.locale
                          ? "bg-[var(--accent)] text-white font-semibold"
                          : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
                      )}
                    >
                      <span>{loc.nativeName}</span>
                      <span
                        className={cn(
                          "text-[11px] font-mono",
                          loc.code === settings.locale ? "text-white/80" : "text-[var(--ink-3)]"
                        )}
                      >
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
              className="h-9 px-3 rounded-full glass-pill text-[var(--ink)] flex items-center gap-1.5 text-[12px] font-semibold hover:bg-[var(--surface-strong)] transition-colors"
              title="All processing happens locally in this browser"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--success)] shadow-[0_0_0_3px_var(--success-soft)]" />
              <span>{t.common.localBadge}</span>
            </Link>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full glass-pill hover:bg-[var(--surface-strong)] flex items-center justify-center text-[var(--ink)] cursor-pointer transition-colors"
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
              className="w-9 h-9 rounded-full glass-pill hover:bg-[var(--surface-strong)] flex items-center justify-center text-[var(--ink)] transition-colors"
            >
              <Settings className="w-4 h-4" />
            </Link>

            {/* Download Center CTA */}
            <Link
              href={lp("/download/")}
              className="h-9 px-4 rounded-full bg-gradient-to-r from-[#2785e8] to-[#56aef5] text-white flex items-center gap-1.5 text-[12.5px] font-semibold tactile-primary"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{t.navigation.download}</span>
            </Link>
          </div>
        </header>

        {/* Mobile Sticky Glass Header */}
        <header className="flex lg:hidden h-[58px] sticky top-0 z-20 items-center justify-between px-4 border-b border-[var(--line-soft)] bg-[var(--paper)]/75 backdrop-blur-xl">
          <Link href={lp("/")} className="flex items-center gap-2 font-bold text-[16px] tracking-[-0.03em]">
            <DropLogo size={24} />
            <span className="font-[family-name:var(--font-display)]">DROP</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <Link
              href={lp("/download/")}
              aria-label={t.navigation.download}
              className="h-8 px-3 rounded-full bg-gradient-to-r from-[#2785e8] to-[#56aef5] text-white flex items-center gap-1.5 text-[12px] font-semibold tactile-primary"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:inline sm:inline">{t.navigation.download}</span>
            </Link>
            <Link
              href={lp("/privacy/")}
              className="h-8 px-2.5 rounded-full glass-pill text-[var(--ink)] flex items-center gap-1.5 text-[11.5px] font-semibold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)]" />
              {t.common.localBadge}
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-full glass-pill flex items-center justify-center text-[var(--ink)]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              href={lp("/contact/")}
              aria-label={t.navigation.contact}
              className="w-8 h-8 rounded-full glass-pill flex items-center justify-center text-[var(--ink)]"
            >
              <Mail className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 min-w-0 pb-24 lg:pb-0">{children}</main>

        {/* Frosted Glass Footer */}
        <footer className="border-t border-[var(--line-soft)] bg-[var(--surface)] backdrop-blur-xl px-6 py-8 mt-14 mb-16 lg:mb-0">
          <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link href={lp("/")} className="inline-flex items-center gap-2 font-bold text-[16px]">
                  <DropLogo size={22} />
                  <span className="font-[family-name:var(--font-display)]">DROP</span>
                </Link>
                <span className="text-[13px] font-medium text-[var(--ink-2)]">
                  {t.common.tagline}.
                </span>
                <a
                  href={SOCIAL_LINKS.coffee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-pill text-[var(--ink)] text-[12.5px] font-semibold tactile"
                >
                  <Coffee className="w-3.5 h-3.5 text-[var(--accent)]" />
                  {t.navigation.buyMeCoffee}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] font-medium text-[var(--ink-2)]">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    href={lp(`/${c.id}/`)}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {(t.categories as Record<string, string>)[`${c.id}_short`] ?? c.shortName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--line-soft)] text-[12.5px] text-[var(--ink-3)] flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-semibold text-[var(--ink)]">DROP</span>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] transition-colors"
              >
                X @ikykAlok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] transition-colors"
              >
                GitHub @ikykalok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] transition-colors"
              >
                Instagram @ikyk.alok
              </a>
              <span>·</span>
              <a
                href={SOCIAL_LINKS.email}
                className="hover:text-[var(--ink)] transition-colors"
              >
                {SOCIAL_LINKS.emailText}
              </a>
              <span>·</span>
              <Link href={lp("/contact/")} className="hover:text-[var(--ink)] transition-colors">
                {t.navigation.contact}
              </Link>
              <span>·</span>
              <Link href={lp("/privacy/")} className="hover:text-[var(--ink)] transition-colors">
                {t.navigation.privacy}
              </Link>
              <span>·</span>
              <Link href={lp("/download/")} className="hover:text-[var(--ink)] transition-colors">
                {t.navigation.download}
              </Link>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile 5-slot Frosted Glass Bottom Dock */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-[66px] border-t border-[var(--edge)] bg-[var(--surface-strong)] backdrop-blur-2xl grid grid-cols-5 items-center px-2 shadow-[0_-8px_30px_rgba(23,43,69,0.08)]">
        <Link
          href={lp("/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px]",
            basePath === "/" ? "text-[var(--accent)] font-semibold" : "text-[var(--ink-3)] font-medium"
          )}
        >
          <Home className="w-4 h-4" />
          <span>{t.navigation.home}</span>
        </Link>
        <button
          type="button"
          onClick={() => setBrowseSheetOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[var(--ink-3)] cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>{t.navigation.browse}</span>
        </button>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t.navigation.search}
            className="w-12 h-12 -mt-4 rounded-full bg-gradient-to-br from-[#2785e8] to-[#65b9f2] text-white flex items-center justify-center tactile-primary cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
        <Link
          href={lp("/recent/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px]",
            basePath.startsWith("/recent")
              ? "text-[var(--accent)] font-semibold"
              : "text-[var(--ink-3)] font-medium"
          )}
        >
          <Clock className="w-4 h-4" />
          <span>{t.navigation.recent}</span>
        </Link>
        <Link
          href={lp("/settings/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px]",
            basePath.startsWith("/settings")
              ? "text-[var(--accent)] font-semibold"
              : "text-[var(--ink-3)] font-medium"
          )}
        >
          <Settings className="w-4 h-4" />
          <span>{t.navigation.settings}</span>
        </Link>
      </nav>

      {/* Mobile Browse Categories Glass Sheet */}
      {browseSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#0b1424]/35 backdrop-blur-sm flex items-end animate-fade-in"
          onClick={() => setBrowseSheetOpen(false)}
        >
          <div
            className="w-full max-h-[80vh] overflow-y-auto rounded-t-[24px] glass-surface-strong p-5 animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-bold text-[15px]">{t.navigation.categories}</span>
              <button
                type="button"
                onClick={() => setBrowseSheetOpen(false)}
                className="text-xs font-semibold text-[var(--ink)] px-3 py-1 rounded-full glass-pill"
              >
                {t.common.close}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {CATEGORIES.map((cat) => {
                const catShort =
                  (t.categories as Record<string, string>)[`${cat.id}_short`] ??
                  cat.shortName;
                return (
                  <Link
                    key={cat.id}
                    href={lp(`/${cat.id}/`)}
                    onClick={() => setBrowseSheetOpen(false)}
                    className="flex items-center justify-between p-3 rounded-[14px] glass-surface hover:bg-[var(--surface-strong)]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CategoryIcon category={cat.id} size="sm" />
                      <span className="text-[13px] font-semibold truncate">
                        {catShort}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-[var(--ink-3)] tabular-nums">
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
        "flex items-center gap-2.5 px-3 py-2 rounded-[12px] text-[13.5px] font-semibold transition-all border",
        active
          ? "bg-[var(--surface-strong)] text-[var(--accent)] border-[var(--edge)] shadow-[var(--sh-sm)]"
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
      <Link href={localizePath(`/${cat.id}/`, locale)} className="font-semibold hover:underline">
        {catName}
      </Link>
      <span className="text-[var(--ink-4)]">·</span>
      <span className="text-[var(--ink-3)] font-medium">
        {formatTemplate(t.common.toolsCount, { count: cat.count })}
      </span>
    </div>
  );
}
