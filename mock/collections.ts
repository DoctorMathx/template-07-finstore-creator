import type { ProductCategory } from "@/lib/types";

export type Collection = {
  slug: ProductCategory;
  title: string;
  tagline: string;
  description: string;
  eyebrow: string;
};

export const collections: Collection[] = [
  {
    slug: "courses",
    title: "Courses & cohorts",
    tagline: "Learn a real skill, at your own pace or with a group.",
    eyebrow: "Courses",
    description:
      "Practical, senior-level courses on positioning, launching, pricing, and building a creator business that lasts.",
  },
  {
    slug: "downloads",
    title: "Digital downloads",
    tagline: "Ebooks, PDFs, and toolkits you can use tonight.",
    eyebrow: "Downloads",
    description: "Tight, useful downloads from the studio — no fluff, no filler.",
  },
  {
    slug: "templates",
    title: "Templates",
    tagline: "Notion, docs, and spreadsheets that respect your work.",
    eyebrow: "Templates",
    description: "Templates for launching, planning, and running your creator business.",
  },
  {
    slug: "memberships",
    title: "Memberships",
    tagline: "A quiet room to grow, month after month.",
    eyebrow: "Membership",
    description: "Ongoing workshops, templates, and a moderated community of serious creators.",
  },
  {
    slug: "coaching",
    title: "1:1 Coaching",
    tagline: "Sit with a senior. Leave with a plan.",
    eyebrow: "Coaching",
    description: "Focused, private sessions for creators who want a real conversation.",
  },
  {
    slug: "webinars",
    title: "Webinars & events",
    tagline: "Live sessions and replays from the studio.",
    eyebrow: "Live",
    description: "Ticketed live sessions, workshops, and events — in person and online.",
  },
  {
    slug: "services",
    title: "Services",
    tagline: "Done-with-you engagements for your next big move.",
    eyebrow: "Services",
    description: "Audits, intensives, and short engagements from the studio.",
  },
  {
    slug: "bundles",
    title: "Bundles",
    tagline: "Curated bundles for less than buying separately.",
    eyebrow: "Bundles",
    description: "Save when you pick a themed bundle of studio products.",
  },
];

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);
