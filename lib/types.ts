export type ProductType =
  | "ebook"
  | "pdf"
  | "template"
  | "notion"
  | "spreadsheet"
  | "design-asset"
  | "download"
  | "video-course"
  | "audio-course"
  | "webinar"
  | "cohort"
  | "membership"
  | "coaching"
  | "consultation"
  | "bundle"
  | "service"
  | "event";

export type ProductCategory =
  | "courses"
  | "downloads"
  | "templates"
  | "memberships"
  | "coaching"
  | "webinars"
  | "services"
  | "bundles";

export type Product = {
  id: string;
  title: string;
  slug: string;
  productType: ProductType;
  category: ProductCategory;
  shortDescription: string;
  fullDescription?: string;
  price: number;
  compareAtPrice?: number;
  thumbnail: string;
  mediaGallery?: string[];
  badge?: "new" | "bestseller" | "free" | "live";
  rating?: number;
  salesCount?: number;
  deliveryType?: "instant" | "scheduled" | "live" | "on-request";
  accessType?: "lifetime" | "6-months" | "12-months" | "recurring" | "session";
  duration?: string;
  level?: "beginner" | "intermediate" | "advanced" | "all-levels";
  instructor?: string;
  featured?: boolean;
  flagship?: boolean;
  highlights?: string[];
  includes?: string[];
  outcomes?: string[];
  whoFor?: string[];
  ctaLabel?: string;
  relatedProducts?: string[];
  // course-specific
  modules?: { title: string; lessons: string[]; duration?: string }[];
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role?: string;
  avatar?: string;
  productId?: string;
  rating?: number;
};

export type Faq = { id: string; question: string; answer: string; topic?: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  kind?: "article" | "video" | "podcast" | "resource";
};

export type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string; description?: string }[];
};

export type PricingTier = {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year" | "one-time";
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
};
