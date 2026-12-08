export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subsections?: {
    id: string;
    heading: string;
    paragraphs: string[];
  }[];
}

export interface BlogRelatedLink {
  label: string;
  href: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  categoryColorVar: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  readingTimeMinutes: number;
  excerpt: string;
  intro: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  relatedTools: BlogRelatedLink[];
  relatedPostSlugs: string[];
}
