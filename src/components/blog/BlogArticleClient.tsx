"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  HelpCircle,
  Tag,
  Wrench,
} from "lucide-react";
import type { BlogPost } from "@/components/blog/types";
import { AppShell } from "@/components/jellykit/AppShell";

export function BlogArticleClient({
  post,
  relatedPosts,
}: {
  post: BlogPost;
  relatedPosts: BlogPost[];
}) {
  return (
    <AppShell
      breadcrumb={
        <div className="flex items-center gap-1.5 text-[13px] font-bold truncate">
          <Link href="/" className="text-[var(--ink-3)] hover:text-[var(--ink)]">
            Drop
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-4)] shrink-0" />
          <Link
            href="/blog/"
            className="text-[var(--ink-3)] hover:text-[var(--ink)]"
          >
            Blog
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-4)] shrink-0" />
          <span className="truncate">{post.title}</span>
        </div>
      }
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[var(--ink-2)] hover:text-[var(--ink)]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all articles
          </Link>
        </div>

        <article className="border-2 border-[var(--edge)] rounded-[var(--r-xl)] bg-[var(--surface)] p-6 sm:p-10 shadow-[4px_4px_0_var(--edge)]">
          {/* Article Header */}
          <header className="pb-8 border-b-2 border-[var(--line-soft)] mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--r-sm)] border-2 border-[var(--edge)] text-[12px] font-extrabold uppercase tracking-[0.04em]"
                style={{
                  backgroundColor: `var(${post.categoryColorVar}, var(--paper-2))`,
                }}
              >
                <Tag className="w-3.5 h-3.5" />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--ink-3)]">
                <Calendar className="w-3.5 h-3.5" />
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--ink-3)]">
                <Clock className="w-3.5 h-3.5" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.1] mb-4">
              {post.title}
            </h1>

            <p className="text-[17px] sm:text-[19px] text-[var(--ink-2)] leading-relaxed">
              {post.excerpt}
            </p>
          </header>

          {/* Table of Contents */}
          <nav
            aria-label="Table of contents"
            className="mb-10 p-5 rounded-[var(--r-lg)] border-2 border-[var(--edge)] bg-[var(--paper-2)]"
          >
            <h2 className="text-[13px] font-extrabold uppercase tracking-[0.05em] text-[var(--ink-2)] mb-3">
              In this guide
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[14px] font-bold">
              {post.sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[var(--ink-2)] hover:text-[var(--ink)] hover:underline underline-offset-2"
                  >
                    {idx + 1}. {section.heading}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="text-[var(--ink-2)] hover:text-[var(--ink)] hover:underline underline-offset-2"
                >
                  {post.sections.length + 1}. Frequently Asked Questions
                </a>
              </li>
            </ol>
          </nav>

          {/* Intro */}
          <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.75] text-[var(--ink-2)] mb-10">
            {post.intro.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Main Sections */}
          <div className="space-y-12">
            {post.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-20">
                <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.02em] text-[var(--ink)] mb-4">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[var(--ink-2)]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {section.subsections && section.subsections.length > 0 && (
                  <div className="mt-7 space-y-7 pl-0 sm:pl-4 border-l-0 sm:border-l-2 border-[var(--line-mid)]">
                    {section.subsections.map((sub) => (
                      <div key={sub.id} id={sub.id} className="scroll-mt-20">
                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-[-0.015em] text-[var(--ink)] mb-3">
                          {sub.heading}
                        </h3>
                        <div className="space-y-4 text-[16px] leading-[1.75] text-[var(--ink-2)]">
                          {sub.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Related Tools */}
          {post.relatedTools.length > 0 && (
            <section className="mt-14 pt-8 border-t-2 border-[var(--line-soft)]">
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="w-5 h-5" />
                <h2 className="text-2xl font-black tracking-[-0.02em]">
                  Try These Drop Tools Locally
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {post.relatedTools.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="p-4 rounded-[var(--r-md)] border-2 border-[var(--edge)] bg-[var(--paper-2)] hover:bg-[var(--hover)] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-extrabold text-[15px] text-[var(--ink)] mb-1 flex items-center justify-between">
                        <span>{tool.label}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </div>
                      <p className="text-[13px] text-[var(--ink-3)] leading-snug">
                        {tool.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* FAQs */}
          {post.faqs.length > 0 && (
            <section
              id="faq"
              className="mt-14 pt-8 border-t-2 border-[var(--line-soft)] scroll-mt-20"
            >
              <div className="flex items-center gap-2 mb-6">
                <HelpCircle className="w-5 h-5" />
                <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.02em]">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-4">
                {post.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-[var(--r-md)] border-2 border-[var(--edge)] bg-[var(--paper-2)]"
                  >
                    <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[var(--ink)] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-black tracking-[-0.02em] mb-5">
              Related Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}/`}
                  className="p-5 rounded-[var(--r-lg)] border-2 border-[var(--edge)] bg-[var(--surface)] shadow-[3px_3px_0_var(--edge)] hover:-translate-y-0.5 transition-all"
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.04em] text-[var(--ink-3)] mb-2">
                    {rel.category} • {rel.readingTimeMinutes} min read
                  </div>
                  <h3 className="text-[18px] font-black tracking-[-0.015em] mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-[14px] text-[var(--ink-2)] line-clamp-2">
                    {rel.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
