import type { BlogPost } from "./types";
import { post01 } from "./blogs/post-01";
import { post02 } from "./blogs/post-02";
import { post03 } from "./blogs/post-03";
import { post04 } from "./blogs/post-04";
import { post05 } from "./blogs/post-05";
import { post06 } from "./blogs/post-06";
import { post07 } from "./blogs/post-07";
import { post08 } from "./blogs/post-08";
import { post09 } from "./blogs/post-09";
import { post10 } from "./blogs/post-10";

export * from "./types";

export const ALL_BLOG_POSTS: BlogPost[] = [
  post01,
  post02,
  post03,
  post04,
  post05,
  post06,
  post07,
  post08,
  post09,
  post10,
];

export function getAllBlogPosts(): BlogPost[] {
  return ALL_BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return ALL_BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(post: BlogPost): BlogPost[] {
  return post.relatedPostSlugs
    .map((slug) => getBlogPostBySlug(slug))
    .filter((p): p is BlogPost => Boolean(p));
}

export function getAdjacentBlogPosts(slug: string): {
  prev: BlogPost | null;
  next: BlogPost | null;
} {
  const idx = ALL_BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_BLOG_POSTS[idx - 1] : null,
    next: idx < ALL_BLOG_POSTS.length - 1 ? ALL_BLOG_POSTS[idx + 1] : null,
  };
}
