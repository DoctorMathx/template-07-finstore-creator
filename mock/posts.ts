import type { Post } from "@/lib/types";

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const posts: Post[] = [
  {
    slug: "quiet-launches",
    title: "The case for quiet launches",
    excerpt:
      "You don't need a countdown timer and 47 bonuses to hit a strong number. A calm case for calm launches.",
    cover: img("photo-1521737604893-d14cc237f11d"),
    category: "Launches",
    readTime: "6 min read",
    date: "Jun 24, 2026",
    author: "Ada Nwosu",
    kind: "article",
  },
  {
    slug: "premium-pricing-africa",
    title: "Premium pricing in African markets",
    excerpt:
      "How to price with confidence when your audience is used to paying less — without cheapening your work.",
    cover: img("photo-1552664730-d307ca884978"),
    category: "Pricing",
    readTime: "9 min read",
    date: "Jun 12, 2026",
    author: "Ada Nwosu",
    kind: "article",
  },
  {
    slug: "notion-vs-docs",
    title: "Notion vs. Docs: what to sell",
    excerpt:
      "Deciding the right format for your next template product isn't cosmetic — it changes who buys.",
    cover: img("photo-1611224923853-80b023f02d71"),
    category: "Products",
    readTime: "5 min read",
    date: "May 30, 2026",
    author: "Ada Nwosu",
    kind: "article",
  },
  {
    slug: "creator-cash-flow",
    title: "A calmer cash flow for creators",
    excerpt: "One-off launches feel great. Recurring revenue lets you sleep. A short primer on getting there.",
    cover: img("photo-1517245386807-bb43f82c33c4"),
    category: "Money",
    readTime: "7 min read",
    date: "May 14, 2026",
    author: "Ada Nwosu",
    kind: "article",
  },
  {
    slug: "podcast-brand-fit",
    title: "Podcast: The brand-fit conversation",
    excerpt: "Thirty minutes on how creators know when their brand and offer are actually aligned.",
    cover: img("photo-1487412720507-e7ab37603c6f"),
    category: "Podcast",
    readTime: "32 min listen",
    date: "May 05, 2026",
    author: "Ada Nwosu",
    kind: "podcast",
  },
  {
    slug: "video-membership-model",
    title: "Video: How I re-designed my membership",
    excerpt: "A 14-minute walkthrough of pruning a membership from 9 benefits to 3 that actually get used.",
    cover: img("photo-1517048676732-d65bc937f952"),
    category: "Membership",
    readTime: "14 min watch",
    date: "Apr 21, 2026",
    author: "Ada Nwosu",
    kind: "video",
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
