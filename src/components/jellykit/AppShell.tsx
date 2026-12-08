"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Coffee,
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
import { LOCALES } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useApp } from "./AppContext";
import { CategoryIcon, JellykitLogo } from "./CategoryIcon";
import { CommandPalette } from "./CommandPalette";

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
  const { settings, updateSettings, strings, setSearchOpen } = useApp();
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
          "hidden lg:flex flex-col shrink-0 sticky top-0 h-screen border-r border-[var(--edge)] bg-[var(--paper-2)] transition-[width] duration-200 ease-[var(--ease)] z-30",
          sidebarExpanded ? "w-[248px]" : "w-[68px]"
        )}
      >
        {/* Top brand row */}
        <div className="h-[56px] px-3.5 flex items-center justify-between border-b border-[var(--edge)]">
          <Link
            href="/"
            className="flex items-center gap-2.5 min-w-0 font-extrabold tracking-tight text-[15px]"
          >
            <JellykitLogo size={22} />
            {sidebarExpanded && (
              <span className="truncate tracking-[0.04em]">JELLYKIT</span>
            )}
          </Link>
          <button
            type="button"
            onClick={() =>
              updateSettings({ sidebarExpanded: !sidebarExpanded })
            }
            aria-label={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
            className="p-1.5 rounded-[var(--r-sm)] text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--hover)] cursor-pointer"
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
              "w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] text-[13px] text-[var(--ink-2)] hover:bg-[var(--hover)] transition-colors cursor-pointer",
              !sidebarExpanded && "justify-center px-0"
            )}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Search className="w-3.5 h-3.5 text-[var(--ink-3)] shrink-0" />
              {sidebarExpanded && (
                <span className="truncate text-left leading-tight">
                  {strings.searchEverything}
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
        <nav className="px-2.5 space-y-0.5">
          <SidebarNavLink
            href="/"
            active={pathname === "/"}
            expanded={sidebarExpanded}
            icon={<Home className="w-4 h-4" />}
            label={strings.home}
          />
          <SidebarNavLink
            href="/recent/"
            active={pathname.startsWith("/recent")}
            expanded={sidebarExpanded}
            icon={<Clock className="w-4 h-4" />}
            label={strings.recent}
          />
          <SidebarNavLink
            href="/favorites/"
            active={pathname.startsWith("/favorites")}
            expanded={sidebarExpanded}
            icon={<Star className="w-4 h-4" />}
            label={strings.favorites}
          />
        </nav>

        {/* Scrollable Tools Categories */}
        <div className="mt-4 px-2.5 flex-1 overflow-y-auto pb-3">
          {sidebarExpanded && (
            <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-4)]">
              {strings.tools}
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
                      "flex items-center rounded-[var(--r)] transition-colors",
                      isCurrent || isOpen
                        ? "bg-[var(--cat-tint)] text-[var(--ink)]"
                        : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
                    )}
                  >
                    <Link
                      href={`/${cat.id}/`}
                      className={cn(
                        "flex-1 flex items-center gap-2.5 px-2 py-1.5 min-w-0 text-[13px] font-medium",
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
                        className="flex items-center gap-1 pr-2 py-1.5 text-[11.5px] text-[var(--ink-4)] hover:text-[var(--ink)] cursor-pointer"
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
                    <div className="ml-4 pl-3 mt-0.5 mb-1.5 border-l border-[var(--edge)] space-y-0.5">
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
                                ? "bg-[var(--ink)] text-[var(--paper)] font-semibold"
                                : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
                            )}
                          >
                            {tool.name}
                          </Link>
                        );
                      })}
                      <Link
                        href={`/${cat.id}/`}
                        className="block px-2.5 py-1 text-[12px] text-[var(--ink-3)] hover:text-[var(--ink)]"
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
            href="https://buymeacoffee.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "w-full flex items-center justify-center gap-2 py-2 px-3 rounded-[var(--r)] bg-[var(--yellow)] text-[#161513] font-semibold text-[13px] tactile cursor-pointer",
              !sidebarExpanded && "px-0"
            )}
            title={strings.buyMeCoffee}
          >
            <Coffee className="w-4 h-4 shrink-0" />
            {sidebarExpanded && <span>{strings.buyMeCoffee}</span>}
          </a>
          {sidebarExpanded && (
            <div className="flex items-center justify-between px-1 text-[11.5px] text-[var(--ink-3)]">
              <Link href="/contact/" className="hover:text-[var(--ink)]">
                {strings.contact}
              </Link>
              <Link href="/privacy/" className="hover:text-[var(--ink)]">
                {strings.privacy}
              </Link>
              <Link href="/settings/" className="hover:text-[var(--ink)]">
                {strings.settings}
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Desktop Header */}
        <header className="hidden lg:flex h-[56px] sticky top-0 z-20 items-center justify-between px-6 border-b border-[var(--edge)] bg-[var(--paper)]/90 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            {breadcrumb ?? (
              <div className="flex items-center gap-3 text-[13px]">
                <span className="font-medium text-[var(--ink-2)]">
                  {strings.dashboard}
                </span>
                <span className="text-[var(--ink-4)]">|</span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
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
                className="h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] flex items-center gap-1.5 text-[12px] font-semibold cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[var(--ink-3)]" />
                <span>{currentLocale.label}</span>
                <ChevronDown className="w-3 h-3 text-[var(--ink-3)]" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-1.5 w-[220px] max-h-[340px] overflow-y-auto rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] shadow-[var(--sh-lg)] p-1.5 z-50 animate-pop-in">
                  {LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => {
                        updateSettings({ locale: loc.code });
                        setLangOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center justify-between px-2.5 py-1.5 rounded-[var(--r-sm)] text-[12.5px] cursor-pointer",
                        loc.code === settings.locale
                          ? "bg-[var(--active)] font-semibold text-[var(--ink)]"
                          : "text-[var(--ink-2)] hover:bg-[var(--hover)]"
                      )}
                    >
                      <span>{loc.nativeName}</span>
                      <span className="text-[11px] font-mono text-[var(--ink-4)]">
                        {loc.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Local Pill */}
            <Link
              href="/privacy/"
              className="h-8 px-2.5 rounded-[var(--r-sm)] border border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)] flex items-center gap-1.5 text-[12px] font-semibold"
              title="All processing happens locally in this browser"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--success)]" />
              <span>{strings.localBadge}</span>
            </Link>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] flex items-center justify-center text-[var(--ink-2)] cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Settings */}
            <Link
              href="/settings/"
              aria-label="Settings"
              className="w-8 h-8 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] hover:bg-[var(--hover)] flex items-center justify-center text-[var(--ink-2)]"
            >
              <Settings className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Mobile Sticky Header */}
        <header className="flex lg:hidden h-[54px] sticky top-0 z-20 items-center justify-between px-4 border-b border-[var(--edge)] bg-[var(--paper)]/95 backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2 font-extrabold text-[15px]">
            <JellykitLogo size={20} />
            <span className="tracking-[0.04em]">JELLYKIT</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <Link
              href="/privacy/"
              className="h-8 px-2.5 rounded-[var(--r-sm)] bg-[var(--success-soft)] border border-[var(--success)]/30 text-[var(--success)] flex items-center gap-1.5 text-[12px] font-semibold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)]" />
              {strings.localBadge}
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink-2)]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href="https://buymeacoffee.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={strings.buyMeCoffee}
              className="w-8 h-8 rounded-[var(--r-sm)] bg-[var(--yellow)] text-[#161513] flex items-center justify-center border border-black/15"
            >
              <Coffee className="w-4 h-4" />
            </a>
            <Link
              href="/contact/"
              aria-label={strings.contact}
              className="w-8 h-8 rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink-2)]"
            >
              <Mail className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 min-w-0 pb-24 lg:pb-0">{children}</main>

        {/* Footer */}
        <footer className="border-t border-[var(--edge)] px-6 py-8 mt-12 mb-16 lg:mb-0">
          <div className="max-w-[1200px] mx-auto flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-extrabold text-[15px]">Jellykit.</span>
                <span className="text-[13px] text-[var(--ink-3)]">
                  Nothing leaves your device.
                </span>
                <a
                  href="https://buymeacoffee.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--r-sm)] bg-[var(--yellow)] text-[#161513] text-[12.5px] font-semibold tactile"
                >
                  <Coffee className="w-3.5 h-3.5" />
                  {strings.buyMeCoffee}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[var(--ink-3)]">
                {CATEGORIES.filter((c) => c.id !== "career").map((c) => (
                  <Link
                    key={c.id}
                    href={`/${c.id}/`}
                    className="hover:text-[var(--ink)] transition-colors"
                  >
                    {c.shortName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-[12px] text-[var(--ink-4)] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Made by Abhinav Jha</span>
              <span>·</span>
              <a
                href="https://x.com/AbhinavXJ"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[var(--ink-2)]"
              >
                X @AbhinavXJ
              </a>
              <span>·</span>
              <a
                href="mailto:abhinavjha10715@gmail.com"
                className="underline hover:text-[var(--ink-2)]"
              >
                abhinavjha10715@gmail.com
              </a>
              <span>·</span>
              <Link href="/contact/" className="underline hover:text-[var(--ink-2)]">
                {strings.contact}
              </Link>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile 5-slot Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-[62px] border-t border-[var(--edge)] bg-[var(--paper-2)]/95 backdrop-blur-md grid grid-cols-5 items-center px-2">
        <Link
          href="/"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px]",
            pathname === "/" ? "text-[var(--ink)] font-semibold" : "text-[var(--ink-3)]"
          )}
        >
          <Home className="w-4 h-4" />
          <span>{strings.home}</span>
        </Link>
        <button
          type="button"
          onClick={() => setBrowseSheetOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] text-[var(--ink-3)] cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>{strings.browse}</span>
        </button>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={strings.search}
            className="w-11 h-11 -mt-3 rounded-[var(--r)] bg-[var(--yellow)] text-[#161513] flex items-center justify-center tactile shadow-md cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
        <Link
          href="/recent/"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px]",
            pathname.startsWith("/recent")
              ? "text-[var(--ink)] font-semibold"
              : "text-[var(--ink-3)]"
          )}
        >
          <Clock className="w-4 h-4" />
          <span>{strings.recent}</span>
        </Link>
        <Link
          href="/settings/"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px]",
            pathname.startsWith("/settings")
              ? "text-[var(--ink)] font-semibold"
              : "text-[var(--ink-3)]"
          )}
        >
          <Settings className="w-4 h-4" />
          <span>{strings.settings}</span>
        </Link>
      </nav>

      {/* Mobile Browse Categories Sheet */}
      {browseSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 flex items-end animate-fade-in"
          onClick={() => setBrowseSheetOpen(false)}
        >
          <div
            className="w-full max-h-[80vh] overflow-y-auto rounded-t-[18px] border-t border-[var(--edge-strong)] bg-[var(--surface)] p-4 animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-[15px]">Browse Categories</span>
              <button
                type="button"
                onClick={() => setBrowseSheetOpen(false)}
                className="text-xs text-[var(--ink-3)] px-2 py-1 rounded border border-[var(--edge)]"
              >
                Close
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/${cat.id}/`}
                  onClick={() => setBrowseSheetOpen(false)}
                  className="flex items-center justify-between p-2.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)]"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <CategoryIcon category={cat.id} size="sm" />
                    <span className="text-[13px] font-medium truncate">
                      {cat.shortName}
                    </span>
                  </span>
                  <span className="text-[11px] text-[var(--ink-3)] tabular-nums">
                    {cat.count}
                  </span>
                </Link>
              ))}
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
        "flex items-center gap-2.5 px-2.5 py-2 rounded-[var(--r)] text-[13.5px] font-medium transition-colors",
        active
          ? "bg-[var(--ink)] text-[var(--paper)] font-semibold"
          : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]",
        !expanded && "justify-center px-0"
      )}
    >
      {icon}
      {expanded && <span className="truncate">{label}</span>}
    </Link>
  );
}

export function CategoryBreadCrumb({ categoryId }: { categoryId: CategoryId }) {
  const cat = getCategoryById(categoryId);
  if (!cat) return null;
  return (
    <div className="flex items-center gap-2.5 text-[13px]">
      <CategoryIcon category={categoryId} size="sm" />
      <Link href={`/${cat.id}/`} className="font-semibold hover:underline">
        {cat.name}
      </Link>
      <span className="text-[var(--ink-4)]">·</span>
      <span className="text-[var(--ink-3)]">{cat.count} tools</span>
    </div>
  );
}
