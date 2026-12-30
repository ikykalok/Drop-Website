"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Coffee,
  Download,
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
import { extractLocaleFromPath, formatTemplate, localizePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useApp } from "./AppContext";
import { CategoryIcon, DropLogo } from "./CategoryIcon";
import { CommandPalette } from "./CommandPalette";
import { LanguageSelector } from "./LanguageSelector";
import { ToolIcon } from "./ToolIcon";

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
  const { locale, t, settings, updateSettings, setSearchOpen } = useApp();
  const lp = (path: string) => localizePath(path, locale);
  const { basePath } = extractLocaleFromPath(pathname);

  const routeCat = (() => {
    const seg = basePath.split("/").filter(Boolean)[0];
    return seg && CATEGORIES.some((c) => c.id === seg) ? (seg as CategoryId) : null;
  })();

  const [manualExpandedCat, setManualExpandedCat] = useState<CategoryId | null>(null);
  const expandedCat = manualExpandedCat ?? routeCat;

  const [browseSheetOpen, setBrowseSheetOpen] = useState(false);

  const sidebarExpanded = settings.sidebarExpanded;

  const toggleTheme = () => {
    const currentlyDark =
      typeof document !== "undefined" &&
      document.documentElement.getAttribute("data-theme") === "dark";
    updateSettings({ theme: currentlyDark ? "light" : "dark" });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      {/* Subtle Top Announcement Strip */}
      <div className="w-full bg-[var(--paper-2)] text-[var(--ink-2)] border-b border-[var(--edge)] px-4 py-1.5 text-center text-[12px] leading-tight z-40">
        <a
          href="https://github.com/ikykalok/Drop-Website"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 hover:text-[var(--ink)] transition-colors"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
            <span>548 browser-local tools — zero uploads, zero sign-up</span>
          </span>
          <span className="font-medium text-[var(--primary)]">
            Star DROP on GitHub →
          </span>
        </a>
      </div>

      <div className="flex-1 flex min-w-0">
        {/* Desktop Sidebar */}
        <aside
          className={cn(
            "hidden lg:flex flex-col shrink-0 sticky top-0 h-screen border-e border-[var(--edge)] bg-[var(--paper-2)] transition-[width] duration-200 ease-[var(--ease)] z-30",
            sidebarExpanded ? "w-[252px]" : "w-[68px]"
          )}
        >
          {/* Top brand row */}
          <div className="h-[60px] px-4 flex items-center justify-between border-b border-[var(--edge)]">
            <Link
              href={lp("/")}
              className="flex items-center gap-2.5 min-w-0 font-semibold tracking-tight text-[16px]"
            >
              <DropLogo size={26} />
              {sidebarExpanded && (
                <span className="truncate text-[var(--ink)] font-semibold">
                  DROP
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() =>
                updateSettings({ sidebarExpanded: !sidebarExpanded })
              }
              aria-label={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
              className="p-1.5 rounded-[8px] text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--hover)] cursor-pointer transition-colors"
            >
              {sidebarExpanded ? (
                <PanelLeftClose className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <PanelLeftOpen className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>

          {/* Search trigger */}
          <div className="p-3 pb-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={cn(
                "w-full h-9 flex items-center justify-between gap-2 px-3 rounded-[9px] border border-[var(--edge)] bg-[var(--surface)] text-[13px] font-medium text-[var(--ink-2)] hover:border-[var(--edge-strong)] hover:text-[var(--ink)] transition-colors cursor-pointer",
                !sidebarExpanded && "justify-center px-0"
              )}
            >
              <span className="flex items-center gap-2 min-w-0">
                <Search className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" strokeWidth={1.75} />
                {sidebarExpanded && (
                  <span className="truncate text-start leading-tight">
                    {t.navigation.search}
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
          <nav className="px-3 space-y-1">
            <SidebarNavLink
              href={lp("/")}
              active={basePath === "/"}
              expanded={sidebarExpanded}
              icon={<Home className="w-4 h-4" strokeWidth={1.75} />}
              label={t.navigation.home}
            />
            <SidebarNavLink
              href={lp("/recent/")}
              active={basePath.startsWith("/recent")}
              expanded={sidebarExpanded}
              icon={<Clock className="w-4 h-4" strokeWidth={1.75} />}
              label={t.navigation.recent}
            />
            <SidebarNavLink
              href={lp("/favorites/")}
              active={basePath.startsWith("/favorites")}
              expanded={sidebarExpanded}
              icon={<Star className="w-4 h-4" strokeWidth={1.75} />}
              label={t.navigation.favorites}
            />
          </nav>

          {/* Scrollable Tools Categories */}
          <div className="mt-5 px-3 flex-1 overflow-y-auto pb-3">
            {sidebarExpanded && (
              <div className="px-2 pb-1.5 text-[12px] font-medium text-[var(--ink-3)]">
                {t.navigation.tools}
              </div>
            )}
            <div className="space-y-0.5">
              {CATEGORIES.map((cat) => {
                const isCurrent =
                  basePath === `/${cat.id}` || basePath === `/${cat.id}/`;
                const isOpen = expandedCat === cat.id;
                const catShort =
                  (t.categories as Record<string, string>)[`${cat.id}_short`] ??
                  cat.shortName;
                return (
                  <div key={cat.id} data-cat={cat.id}>
                    <div
                      className={cn(
                        "h-9 flex items-center rounded-[8px] transition-colors border",
                        isCurrent || isOpen
                          ? "bg-[var(--surface)] border-[var(--edge)] text-[var(--ink)]"
                          : "border-transparent text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
                      )}
                    >
                      <Link
                        href={lp(`/${cat.id}/`)}
                        className={cn(
                          "flex-1 flex items-center gap-2.5 px-2 min-w-0 text-[13px] font-medium",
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
                            setManualExpandedCat(isOpen ? null : cat.id)
                          }
                          aria-label={`Toggle ${catShort}`}
                          className="flex items-center gap-1 pe-2 py-1 text-[11px] font-mono text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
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
                      <div className="ms-4 ps-2.5 mt-1 mb-1.5 border-s border-[var(--edge-strong)] space-y-0.5">
                        {cat.featured.map((slug) => {
                          const tool = getToolBySlug(slug);
                          if (!tool) return null;
                          const activeTool =
                            basePath === `/tools/${slug}` ||
                            basePath === `/tools/${slug}/`;
                          return (
                            <Link
                              key={slug}
                              href={lp(`/tools/${slug}/`)}
                              className={cn(
                                "flex items-center gap-2 px-2 py-1.5 rounded-[7px] text-[12.5px] truncate transition-colors",
                                activeTool
                                  ? "bg-[var(--surface-3)] text-[var(--ink)] font-medium"
                                  : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
                              )}
                            >
                              <ToolIcon slug={slug} category={cat.id} size="xs" />
                              <span className="truncate">{tool.name}</span>
                            </Link>
                          );
                        })}
                        <Link
                          href={lp(`/${cat.id}/`)}
                          className="block px-2 py-1 text-[12px] font-medium text-[var(--primary)] hover:underline"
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
          <div className="p-3 border-t border-[var(--edge)] space-y-2.5">
            <a
              href={SOCIAL_LINKS.coffee}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "w-full h-9 flex items-center justify-center gap-2 px-3 rounded-[9px] btn-editorial-secondary text-[12.5px] cursor-pointer",
                !sidebarExpanded && "px-0"
              )}
              title={t.navigation.buyMeCoffee}
            >
              <Coffee className="w-3.5 h-3.5 shrink-0 text-[var(--primary)]" strokeWidth={1.75} />
              {sidebarExpanded && <span>{t.navigation.buyMeCoffee}</span>}
            </a>
            {sidebarExpanded && (
              <div className="flex items-center justify-between px-1 text-[11.5px] font-medium text-[var(--ink-3)]">
                <Link href={lp("/contact/")} className="hover:text-[var(--ink)] transition-colors">
                  {t.navigation.contact}
                </Link>
                <Link href={lp("/privacy/")} className="hover:text-[var(--ink)] transition-colors">
                  {t.navigation.privacy}
                </Link>
                <Link href={lp("/settings/")} className="hover:text-[var(--ink)] transition-colors">
                  {t.navigation.settings}
                </Link>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Desktop Floating Glass Navbar */}
          <header className="hidden lg:block sticky top-0 z-20 px-6 pt-3 pb-2 pointer-events-none">
            <div className="pointer-events-auto max-w-[1280px] mx-auto h-[52px] px-4 rounded-[14px] glass-pill flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                {breadcrumb ?? (
                  <div className="flex items-center gap-2.5 text-[13px]">
                    <Link
                      href={lp("/tools/")}
                      className="font-medium text-[var(--ink)] hover:text-[var(--primary)] transition-colors"
                    >
                      {t.navigation.tools}
                    </Link>
                    <span className="text-[var(--ink-4)]">/</span>
                    <button
                      type="button"
                      onClick={() => setSearchOpen(true)}
                      className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] cursor-pointer transition-colors"
                    >
                      <span className="kbd">Ctrl</span>
                      <span className="kbd">K</span>
                      <span>{t.navigation.search}</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {headerActions}

                {/* 50-Language Searchable Selector */}
                <LanguageSelector compact />

                {/* Local Privacy Indicator */}
                <Link
                  href={lp("/privacy/")}
                  className="h-8 px-2.5 rounded-[8px] border border-[var(--edge)] bg-[var(--surface-2)] hover:border-[var(--edge-strong)] text-[var(--ink-2)] hover:text-[var(--ink)] flex items-center gap-1.5 text-[12px] font-medium transition-colors"
                  title="All processing happens locally in this browser"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
                  <span>{t.common.localBadge}</span>
                </Link>

                {/* Theme Toggle (CSS-driven icons to avoid SSR/client mismatch) */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="w-8 h-8 rounded-[8px] border border-[var(--edge)] bg-[var(--surface-2)] hover:border-[var(--edge-strong)] hover:bg-[var(--surface-3)] flex items-center justify-center text-[var(--ink)] cursor-pointer transition-colors"
                >
                  <Sun className="w-3.5 h-3.5 hidden dark:block" strokeWidth={1.75} />
                  <Moon className="w-3.5 h-3.5 block dark:hidden" strokeWidth={1.75} />
                </button>

                {/* Settings */}
                <Link
                  href={lp("/settings/")}
                  aria-label={t.navigation.settings}
                  className="w-8 h-8 rounded-[8px] border border-[var(--edge)] bg-[var(--surface-2)] hover:border-[var(--edge-strong)] hover:bg-[var(--surface-3)] flex items-center justify-center text-[var(--ink)] transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" strokeWidth={1.75} />
                </Link>

                {/* Download Center CTA */}
                <Link
                  href={lp("/download/")}
                  className="h-8 px-3.5 rounded-[8px] btn-editorial-primary flex items-center gap-1.5 text-[12px]"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                  <span>{t.navigation.download}</span>
                </Link>
              </div>
            </div>
          </header>

          {/* Mobile Sticky Glass Header */}
          <header className="flex lg:hidden h-[56px] sticky top-0 z-20 items-center justify-between px-4 border-b border-[var(--edge)] bg-[var(--glass-bg)] backdrop-blur-md">
            <Link
              href={lp("/")}
              className="flex items-center gap-2 font-semibold text-[15.5px] tracking-tight text-[var(--ink)]"
            >
              <DropLogo size={22} />
              <span>DROP</span>
            </Link>
            <div className="flex items-center gap-1.5">
              <LanguageSelector compact />
              <Link
                href={lp("/download/")}
                aria-label={t.navigation.download}
                className="h-8 px-2.5 rounded-[8px] btn-editorial-primary flex items-center gap-1.5 text-[12px]"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden xs:inline sm:inline">
                  {t.navigation.download}
                </span>
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="w-8 h-8 rounded-[8px] border border-[var(--edge)] bg-[var(--surface-2)] flex items-center justify-center text-[var(--ink)]"
              >
                <Sun className="w-3.5 h-3.5 hidden dark:block" />
                <Moon className="w-3.5 h-3.5 block dark:hidden" />
              </button>
              <Link
                href={lp("/contact/")}
                aria-label={t.navigation.contact}
                className="w-8 h-8 rounded-[8px] border border-[var(--edge)] bg-[var(--surface-2)] flex items-center justify-center text-[var(--ink)]"
              >
                <Mail className="w-3.5 h-3.5" />
              </Link>
            </div>
          </header>

          {/* Page Body */}
          <main className="flex-1 min-w-0 overflow-x-clip pb-24 lg:pb-0">{children}</main>

          {/* Clean Grounded Footer */}
          <footer className="bg-[var(--paper-2)] text-[var(--ink)] border-t border-[var(--edge)] px-6 py-10 mt-20 mb-16 lg:mb-0">
            <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={lp("/")} className="inline-flex items-center gap-2 font-semibold text-[15px]">
                    <DropLogo size={22} />
                    <span>DROP</span>
                  </Link>
                  <span className="text-[13px] text-[var(--ink-3)]">
                    Nothing leaves your device
                  </span>
                  <a
                    href={SOCIAL_LINKS.coffee}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] btn-editorial-secondary text-[12.5px]"
                  >
                    <Coffee className="w-3.5 h-3.5 text-[var(--primary)]" />
                    {t.navigation.buyMeCoffee}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[var(--ink-2)]">
                  <Link href={lp("/tools/")} className="hover:text-[var(--ink)] font-medium text-[var(--ink)]">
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
              </div>

              <div className="pt-4 border-t border-[var(--edge)] text-[12.5px] text-[var(--ink-3)] flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="font-semibold text-[var(--ink)]">DROP</span>
                <span>·</span>
                <a
                  href={SOCIAL_LINKS.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink)] underline underline-offset-4"
                >
                  X @ikykAlok
                </a>
                <span>·</span>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink)] underline underline-offset-4"
                >
                  GitHub @ikykalok
                </a>
                <span>·</span>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink)] underline underline-offset-4"
                >
                  Instagram @ikyk.alok
                </a>
                <span>·</span>
                <a
                  href={SOCIAL_LINKS.email}
                  className="hover:text-[var(--ink)] underline underline-offset-4"
                >
                  {SOCIAL_LINKS.emailText}
                </a>
                <span>·</span>
                <Link href={lp("/contact/")} className="hover:text-[var(--ink)] underline underline-offset-4">
                  {t.navigation.contact}
                </Link>
                <span>·</span>
                <Link href={lp("/privacy/")} className="hover:text-[var(--ink)] underline underline-offset-4">
                  {t.navigation.privacy}
                </Link>
                <span>·</span>
                <Link href={lp("/download/")} className="hover:text-[var(--ink)] underline underline-offset-4">
                  {t.navigation.download}
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile 5-slot Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-[64px] border-t border-[var(--edge)] bg-[var(--glass-bg)] backdrop-blur-md grid grid-cols-5 items-center px-2">
        <Link
          href={lp("/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] py-1 transition-colors",
            basePath === "/"
              ? "text-[var(--primary)] font-semibold"
              : "text-[var(--ink-3)] font-medium"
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
            className="w-11 h-11 -mt-3 rounded-[12px] btn-editorial-primary flex items-center justify-center cursor-pointer shadow-[var(--sh)]"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
        <Link
          href={lp("/recent/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] py-1 transition-colors",
            basePath.startsWith("/recent")
              ? "text-[var(--primary)] font-semibold"
              : "text-[var(--ink-3)] font-medium"
          )}
        >
          <Clock className="w-4 h-4" />
          <span>{t.navigation.recent}</span>
        </Link>
        <Link
          href={lp("/settings/")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] py-1 transition-colors",
            basePath.startsWith("/settings")
              ? "text-[var(--primary)] font-semibold"
              : "text-[var(--ink-3)] font-medium"
          )}
        >
          <Settings className="w-4 h-4" />
          <span>{t.navigation.settings}</span>
        </Link>
      </nav>

      {/* Mobile Browse Categories Sheet */}
      {browseSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end animate-fade-in"
          onClick={() => setBrowseSheetOpen(false)}
        >
          <div
            className="w-full max-h-[80vh] overflow-y-auto rounded-t-[20px] border-t border-[var(--edge-strong)] bg-[var(--surface)] p-4 animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="headline-editorial text-[18px]">{t.navigation.categories}</span>
              <button
                type="button"
                onClick={() => setBrowseSheetOpen(false)}
                className="text-xs font-medium text-[var(--ink)] px-3 py-1 rounded-[8px] border border-[var(--edge)] bg-[var(--surface-2)]"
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
                    className="flex items-center justify-between p-2.5 rounded-[10px] border border-[var(--edge)] bg-[var(--surface-2)] hover:border-[var(--edge-strong)]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CategoryIcon category={cat.id} size="sm" />
                      <span className="text-[13px] font-medium truncate">
                        {catShort}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono text-[var(--ink-3)] tabular-nums">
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
        "h-9 flex items-center gap-2.5 px-2.5 rounded-[8px] text-[13px] font-medium transition-colors border",
        active
          ? "bg-[var(--surface)] text-[var(--ink)] border-[var(--edge-strong)] shadow-[var(--sh-sm)]"
          : "border-transparent text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]",
        !expanded && "justify-center px-0"
      )}
    >
      <span className={active ? "text-[var(--primary)]" : "text-[var(--ink-3)]"}>
        {icon}
      </span>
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
      <Link href={localizePath(`/${cat.id}/`, locale)} className="font-medium hover:text-[var(--primary)] hover:underline">
        {catName}
      </Link>
      <span className="text-[var(--ink-4)]">·</span>
      <span className="font-mono text-[12px] text-[var(--ink-3)] tabular-nums">
        {formatTemplate(t.common.toolsCount, { count: cat.count })}
      </span>
    </div>
  );
}
