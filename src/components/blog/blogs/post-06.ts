import type { BlogPost } from "../blog-types";

export const post06: BlogPost = {
  slug: "online-privacy-passwords-redaction-exif-removal",
  title: "Protecting Your Privacy Online: Passwords, Passphrases, Text Redaction, and EXIF Removal",
  seoTitle: "Online Privacy: Passwords, Redaction & EXIF Removal in Browser | Drop",
  metaDescription:
    "How to generate strong passwords with Web Crypto, redact sensitive text before sharing documents, and strip hidden EXIF location data from photos locally.",
  keywords: [
    "password generator web crypto",
    "passphrase generator",
    "text redactor online",
    "remove exif metadata browser",
    "privacy tools",
  ],
  category: "Security & Privacy",
  categoryColorVar: "--cyan",
  publishedAt: "2026-12-04",
  updatedAt: "2026-12-08",
  author: "Drop Engineering",
  readingTimeMinutes: 17,
  excerpt:
    "Privacy slips happen in small moments: reusing a weak password, forgetting to black out an account number, or posting a photo with GPS coordinates embedded.",
  intro: [
    "Most privacy leaks are not dramatic hacks. They happen when someone pastes a support ticket containing a customer's phone number into a public forum, uploads a photo straight from their phone with GPS coordinates intact, or picks a predictable password because they are in a hurry.",
    "Drop's 36 Security & Privacy tools—backed by your browser's native Web Crypto API—help you close those everyday gaps locally.",
  ],
  sections: [
    {
      id: "passwords-and-passphrases",
      heading: "Generating High-Entropy Passwords and Passphrases",
      paragraphs: [
        "Password Generator (/tools/password-generator/) uses crypto.getRandomValues() rather than Math.random(), ensuring true cryptographic randomness. When you need something you can actually type on a phone or read aloud, Passphrase Generator (/tools/passphrase-generator/) builds multi-word Diceware-style passphrases that are both memorable and mathematically strong.",
      ],
    },
    {
      id: "redacting-sensitive-text",
      heading: "Redacting Sensitive Text Before Sharing",
      paragraphs: [
        "Before sharing logs, emails, or transcripts with a colleague or support team, run them through Text Redactor (/tools/text-redactor/). You can mask emails, IP addresses, phone numbers, API keys, or custom patterns locally before copying the cleaned text.",
      ],
    },
    {
      id: "stripping-exif-metadata",
      heading: "Why EXIF Metadata Matters—and How to Remove It",
      paragraphs: [
        "Modern smartphones embed camera model, timestamps, and exact GPS latitude and longitude inside JPEG and HEIC files. Re-encoding or stripping metadata in Drop's image tools removes those hidden tags before you publish photos online.",
      ],
    },
  ],
  faqs: [
    {
      question: "Are generated passwords stored or logged anywhere?",
      answer:
        "No. Passwords and passphrases are generated in memory using Web Crypto and disappear when you close the tab.",
    },
    {
      question: "Does Text Redactor send my logs to an API?",
      answer:
        "No. All pattern matching and masking run locally in your browser.",
    },
  ],
  relatedTools: [
    {
      label: "Password Generator",
      href: "/tools/password-generator/",
      description: "Create cryptographically random passwords locally.",
    },
    {
      label: "Passphrase Generator",
      href: "/tools/passphrase-generator/",
      description: "Generate memorable multi-word passphrases.",
    },
    {
      label: "Text Redactor",
      href: "/tools/text-redactor/",
      description: "Mask emails, keys, and sensitive text before sharing.",
    },
  ],
  relatedPostSlugs: [
    "local-first-browser-tools-vs-cloud-uploads",
    "compress-resize-convert-images-in-browser",
  ],
};
