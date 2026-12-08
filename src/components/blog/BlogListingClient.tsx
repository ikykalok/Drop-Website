"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Search, Tag } from "lucide-react";
import type { BlogPost } from "@/components/blog/types";
import { AppShell } from "@/components/jellykit/AppShell";

export function BlogListingClient({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.keywords.some((k) => k.toLowerCase().includes(q)) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [posts, query, selectedCategory]);

  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-2 text-[13px] font-bold">
          <Link href="/" className="text-[var(--ink-3)] hover:text-[var(--ink)]">
            Drop
          </Link>
          <span className="text-[var(--ink-4)]">/</span>
          <span>Blog</span>
        </div>
      }
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero */}
        <header className="mb-10 border-2 border-[var(--edge)] rounded-[var(--r-xl)] bg-[var(--surface)] p-6 sm:p-10 shadow-[4px_4px_0_var(--edge)]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border-2 border-[var(--edge)] bg-[var(--paper-2)] text-[12px] font-extrabold uppercase tracking-[0.04em] mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            Drop Engineering &amp; Guides
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.08] mb-4">
            Local-First Workflows, Deep-Dives &amp; Practical Guides
          </h1>
          <p className="text-[16px] sm:text-[18px] text-[var(--ink-2)] max-w-3xl leading-relaxed">
            In-depth guides on image compression, private PDF editing, data
            cleaning, developer utilities, security, media processing, and
            running everyday file workflows directly in your browser.
          </p>

          {/* Search and filter bar */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-3)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles by topic, tool, or keyword..."
                aria-label="Search blog articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-[var(--r-md)] border-2 border-[var(--edge)] bg-[var(--field)] text-[14px] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--focus)]"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-[var(--r-sm)] border-2 border-[var(--edge)] text-[12px] font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--ink)] text-[var(--paper)]"
                      : "bg-[var(--paper-2)] text-[var(--ink)] hover:bg-[var(--hover)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </header>

        {/* Results count */}
        <div className="mb-5 flex items-center justify-between text-[13px] font-bold text-[var(--ink-3)]">
          <span>
            Showing {filtered.length} of {posts.length} articles
          </span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="border-2 border-[var(--edge)] rounded-[var(--r-lg)] bg-[var(--surface)] p-10 text-center">
            <p className="text-[16px] font-bold mb-2">No matching articles</p>
            <p className="text-[14px] text-[var(--ink-3)]">
              Try clearing your search filter or picking another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between border-2 border-[var(--edge)] rounded-[var(--r-lg)] bg-[var(--surface)] p-6 shadow-[3px_3px_0_var(--edge)] hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--edge)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--r-sm)] border-2 border-[var(--edge)] text-[11px] font-extrabold uppercase tracking-[0.04em]"
                      style={{
                        backgroundColor: `var(${post.categoryColorVar}, var(--paper-2))`,
                      }}
                    >
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[var(--ink-3)]">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readingTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black tracking-[-0.02em] leading-snug mb-3">
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="hover:underline decoration-2 underline-offset-4"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-[14px] sm:text-[15px] text-[var(--ink-2)] leading-relaxed mb-5">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-[var(--line-soft)] flex items-center justify-between gap-3">
                  <time
                    dateTime={post.publishedAt}
                    className="text-[12px] font-bold text-[var(--ink-3)]"
                  >
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[var(--ink)] hover:gap-2.5 transition-all"
                  >
                    Read article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
