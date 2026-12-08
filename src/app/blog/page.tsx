import type { Metadata } from "next";
import { getAllBlogPosts } from "@/components/blog";
import { BlogListingClient } from "@/components/blog/BlogListingClient";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://drop.tools";

export const metadata: Metadata = {
  title: "Blog — Local-First Browser Tools, Privacy & File Workflows | Drop",
  description:
    "In-depth guides on local-first file processing, image compression, private PDF editing, CSV/JSON data cleaning, developer utilities, security, and media workflows.",
  alternates: {
    canonical: `${BASE_URL}/blog/`,
  },
  openGraph: {
    title: "Drop Blog — Local-First Browser Tools & Practical Guides",
    description:
      "In-depth guides on local-first file processing, image compression, private PDF editing, data cleaning, developer utilities, and security.",
    url: `${BASE_URL}/blog/`,
    type: "website",
  },
};

export default function BlogListingPage() {
  const posts = getAllBlogPosts();
  return <BlogListingClient posts={posts} />;
}
