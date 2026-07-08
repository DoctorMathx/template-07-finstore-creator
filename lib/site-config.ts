// Central config so a single template can adapt to many creator modes.
// Change these values (or swap the whole file per store) and the template rebrands.

export type HomeMode =
  | "course-first"
  | "digital-products"
  | "coaching"
  | "membership"
  | "mixed"
  | "services-plus";

export type HomeModule =
  | "hero"
  | "socialProof"
  | "flagship"
  | "productTypes"
  | "featuredGrid"
  | "creatorBio"
  | "outcomes"
  | "testimonials"
  | "leadMagnet"
  | "content"
  | "faq"
  | "finalCta";

export const siteConfig = {
  brand: {
    name: "Studio Ada",
    tagline: "Practical business skills for African creators.",
    domain: "studioada.co",
    email: "hello@studioada.co",
    whatsapp: "+234 700 000 0000",
    city: "Lagos, Nigeria",
    social: {
      instagram: "https://instagram.com/studioada",
      twitter: "https://twitter.com/studioada",
      youtube: "https://youtube.com/@studioada",
      linkedin: "https://linkedin.com/in/studioada",
    },
  },

  creator: {
    name: "Ada Nwosu",
    role: "Brand strategist & educator",
    portrait: "/img/hero-portrait.jpg",
    shortBio:
      "I help ambitious African creators turn their expertise into premium digital products, courses, and services that sell without the burnout.",
    metric: "9,400+ students across 34 countries",
  },

  home: {
    mode: "mixed" as HomeMode,
    // Reorder / toggle homepage modules per store.
    modules: [
      "hero",
      "socialProof",
      "flagship",
      "productTypes",
      "featuredGrid",
      "creatorBio",
      "outcomes",
      "testimonials",
      "leadMagnet",
      "content",
      "faq",
      "finalCta",
    ] as HomeModule[],
    heroCta: { label: "Explore the studio", href: "/products" },
    heroCtaSecondary: { label: "Read the story", href: "/about" },
  },

  commerce: {
    currency: "₦",
    checkoutTrust: [
      "Secure checkout powered by FinStore",
      "Instant access after purchase",
      "Refund window on select products",
    ],
  },
} as const;
