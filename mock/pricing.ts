import type { PricingTier } from "@/lib/types";

export const membershipTiers: PricingTier[] = [
  {
    id: "monthly",
    name: "Monthly",
    price: 14500,
    interval: "month",
    tagline: "Come and go as you need.",
    features: [
      "Two live workshops every month",
      "Full templates & swipe file vault",
      "Members-only community",
      "Cancel any time",
    ],
    cta: "Join monthly",
  },
  {
    id: "annual",
    name: "Annual",
    price: 145000,
    interval: "year",
    tagline: "Two months free. Best value.",
    features: [
      "Everything in monthly",
      "One 45-minute 1:1 with Ada",
      "Free ticket to the yearly live event",
      "Priority replies in the community",
    ],
    cta: "Join for a year",
    featured: true,
  },
  {
    id: "studio",
    name: "Studio",
    price: 320000,
    interval: "year",
    tagline: "For teams and studios of up to 5.",
    features: [
      "Up to 5 seats",
      "Everything in annual",
      "Team roundtable every quarter",
      "Custom onboarding call",
    ],
    cta: "Enquire for studios",
  },
];

export const servicePackages = [
  {
    id: "clarity",
    name: "Clarity Session",
    price: 65000,
    duration: "60 minutes",
    tagline: "One clean call for one clear decision.",
    features: [
      "Pre-session diagnostic form",
      "60-minute focused session",
      "Recording + one-page summary",
    ],
    cta: "Book a clarity session",
  },
  {
    id: "intensive",
    name: "Strategy Intensive",
    price: 165000,
    duration: "90 minutes + 14 days async",
    tagline: "The most popular way to work together.",
    features: [
      "Deep-dive diagnostic",
      "90-minute strategy session",
      "14 days of async follow-up",
      "Playbook tailored to your business",
    ],
    cta: "Book the intensive",
    featured: true,
  },
  {
    id: "sprint",
    name: "4-Week Sprint",
    price: 640000,
    duration: "4 weeks · weekly calls",
    tagline: "Ship a real thing, together.",
    features: [
      "Weekly 60-minute calls",
      "Async feedback between sessions",
      "Shared workspace and templates",
      "Post-sprint retrospective",
    ],
    cta: "Enquire about the sprint",
  },
];

export const productPricingOptions = [
  {
    id: "single",
    name: "Single access",
    price: 189000,
    tagline: "Lifetime access. One creator.",
    features: ["All 9 modules", "Downloadable workbook", "Lifetime updates"],
    cta: "Enrol now",
  },
  {
    id: "cohort",
    name: "Course + Cohort",
    price: 285000,
    tagline: "Join the next live cohort.",
    features: ["Everything in single access", "Live cohort weekly calls", "Cohort community"],
    cta: "Join the cohort",
    featured: true,
  },
  {
    id: "team",
    name: "Team of 3",
    price: 445000,
    tagline: "For small studios and teams.",
    features: ["3 seats", "Everything in cohort", "One team coaching call"],
    cta: "Enquire for teams",
  },
];
