import type { BlogPost } from "../blog-types";

export const post05: BlogPost = {
  slug: "browser-developer-tools-regex-diff-jwt-base64",
  title: "Essential Browser-Based Developer Utilities: Regex, Diffs, JWTs, Base64, and Timestamps",
  seoTitle: "Browser Developer Tools: Regex, Diff, JWT, Base64 & Timestamps | Drop",
  metaDescription:
    "How to test regular expressions, compare code diffs, decode JWT tokens, encode Base64, and convert Unix timestamps locally without leaking secrets.",
  keywords: [
    "regex tester browser",
    "diff checker local",
    "jwt decoder offline",
    "base64 encoder decoder",
    "unix timestamp converter",
  ],
  category: "Developer",
  categoryColorVar: "--lavender",
  publishedAt: "2026-12-04",
  updatedAt: "2026-12-08",
  author: "Drop Engineering",
  readingTimeMinutes: 18,
  excerpt:
    "Pasting production JWTs or config diffs into random ad-supported websites is a security risk. Here is how Drop's 134 developer tools handle daily debugging locally.",
  intro: [
    "Developers reach for small utilities dozens of times a day: checking a regex against log lines, comparing two config files, decoding a JWT to see why an auth check failed, or converting a Unix timestamp from a database row.",
    "The problem is that many quick online tools are cluttered with trackers or log what you paste. Drop's 134 developer tools run entirely in your browser tab, so you can debug production tokens, payloads, and code snippets without sending anything over the network.",
  ],
  sections: [
    {
      id: "testing-regular-expressions",
      heading: "Testing Regular Expressions Without Guesswork",
      paragraphs: [
        "Regex Tester (/tools/regex-tester/) gives you live match highlighting, capture group breakdowns, and flag toggles (global, case-insensitive, multiline) right in your browser. Instead of running a script five times to see if a pattern catches edge cases, you can paste sample log lines and iterate in real time.",
      ],
    },
    {
      id: "comparing-configs-with-diff-checker",
      heading: "Comparing Configs and Payloads with Diff Checker",
      paragraphs: [
        "When a staging environment works and production does not, the fastest way to spot the difference is a side-by-side diff. Diff Checker (/tools/diff-checker/) highlights added, removed, and modified lines locally, making it safe for environment files, SQL queries, and JSON schemas.",
      ],
    },
    {
      id: "decoding-jwts-safely",
      heading: "Decoding JWTs Safely in Your Browser",
      paragraphs: [
        "A JSON Web Token is just Base64Url-encoded header and payload JSON plus a signature, which means anyone who intercepts it can read the claims inside. Never paste a live session token into a server-backed decoder. JWT Decoder (/tools/jwt-decoder/) parses the header, payload, and expiration timestamps locally.",
      ],
    },
    {
      id: "base64-uuids-and-timestamps",
      heading: "Base64, UUIDs, and Unix Timestamps",
      paragraphs: [
        "Everyday plumbing tasks—encoding credentials with Base64 (/tools/base64/), generating v4 identifiers with UUID Generator (/tools/uuid-generator/), and translating epoch seconds or milliseconds with Timestamp Converter (/tools/timestamp-converter/)—are one click away in the same workspace.",
      ],
    },
  ],
  faqs: [
    {
      question: "Does JWT Decoder verify signatures or send tokens to a server?",
      answer:
        "It decodes and inspects the header and payload locally in your browser without sending the token anywhere.",
    },
    {
      question: "Can I use Diff Checker for sensitive config files?",
      answer:
        "Yes. All diffing runs client-side in JavaScript, so your files never leave your machine.",
    },
  ],
  relatedTools: [
    {
      label: "Regex Tester",
      href: "/tools/regex-tester/",
      description: "Test patterns with live match and group highlighting.",
    },
    {
      label: "Diff Checker",
      href: "/tools/diff-checker/",
      description: "Compare two blocks of text or code side by side.",
    },
    {
      label: "JWT Decoder",
      href: "/tools/jwt-decoder/",
      description: "Inspect JWT headers and claims locally.",
    },
    {
      label: "Timestamp Converter",
      href: "/tools/timestamp-converter/",
      description: "Convert Unix timestamps to human-readable dates.",
    },
  ],
  relatedPostSlugs: [
    "local-first-browser-tools-vs-cloud-uploads",
    "clean-analyze-convert-csv-json-in-browser",
  ],
};
