import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const PRIVATE_PATHS = [
  "/favorites/",
  "/recent/",
  "/settings/",
  "/*/favorites/",
  "/*/recent/",
  "/*/settings/",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Classical search engines
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "Applebot",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      // AI RAG / Search & User-request crawlers (allow for citation & discovery)
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Agent",
          "Gemini-User",
          "MistralAI-User",
          "DuckAssistBot",
          "YouBot",
        ],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      // AI model-training crawlers (block bulk training ingestion)
      {
        userAgent: [
          "GPTBot",
          "ClaudeBot",
          "anthropic-ai",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "Bytespider",
          "Meta-ExternalAgent",
          "DeepSeekBot",
          "Amazonbot",
          "cohere-ai",
          "omgili",
        ],
        disallow: "/",
      },
      // Default policy
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
