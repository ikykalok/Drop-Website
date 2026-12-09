import React from "react";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import type { CategoryMeta, ToolItem } from "@/lib/catalog-types";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbEntry[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
    },
    sameAs: [
      "https://x.com/ikykAlok",
      "https://github.com/ikykalok",
      "https://www.instagram.com/ikyk.alok",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "Kanufreefire07@gmail.com",
      url: `${SITE_URL}/contact/`,
    },
  };
}

export function buildWebSiteSchema(description: string) {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description,
    inLanguage: "en",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildCollectionPageSchema({
  name,
  description,
  path,
  inLanguage = "en",
  itemCount,
  breadcrumbs,
}: {
  name: string;
  description: string;
  path: string;
  inLanguage?: string;
  itemCount: number;
  breadcrumbs: BreadcrumbEntry[];
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: itemCount,
        },
      },
      buildBreadcrumbSchema(breadcrumbs),
    ],
  };
}

export function buildToolPageSchema({
  tool,
  category,
  path,
}: {
  tool: ToolItem;
  category?: CategoryMeta;
  path: string;
}) {
  const url = `${SITE_URL}${path}`;
  const breadcrumbs: BreadcrumbEntry[] = [
    { name: "Home", path: "/" },
    ...(category
      ? [{ name: category.name, path: `/${category.id}/` }]
      : []),
    { name: tool.name, path },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${tool.name} — Free Browser Tool | ${SITE_NAME}`,
        description: `${tool.description}. Runs locally in your browser with zero file uploads.`,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${url}#app` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: tool.name,
        description: `${tool.description}. Processed locally in your browser using standard Web APIs without uploading files to external servers.`,
        url,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any (Web Browser)",
        browserRequirements: "Requires JavaScript and HTML5",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      buildBreadcrumbSchema(breadcrumbs),
    ],
  };
}

export function buildWebPageSchema({
  name,
  description,
  path,
  pageType = "WebPage",
  breadcrumbs,
}: {
  name: string;
  description: string;
  path: string;
  pageType?: "WebPage" | "ContactPage" | "AboutPage";
  breadcrumbs: BreadcrumbEntry[];
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageType,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      buildBreadcrumbSchema(breadcrumbs),
    ],
  };
}
