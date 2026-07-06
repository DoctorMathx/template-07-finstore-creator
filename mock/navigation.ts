import type { NavItem } from "@/lib/types";

export const navItems: NavItem[] = [
  {
    label: "Shop",
    children: [
      { label: "All products", href: "/products", description: "Every product in one place" },
      { label: "Courses", href: "/category/courses", description: "Self-paced & live" },
      { label: "Digital downloads", href: "/category/downloads", description: "Ebooks, PDFs, tools" },
      { label: "Templates", href: "/category/templates", description: "Notion, docs, spreadsheets" },
      { label: "Bundles", href: "/category/bundles", description: "Save with curated packs" },
    ],
  },
  { label: "Membership", href: "/membership" },
  { label: "Coaching", href: "/services" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const footerLinks = {
  shop: [
    { label: "All products", href: "/products" },
    { label: "Courses", href: "/category/courses" },
    { label: "Downloads", href: "/category/downloads" },
    { label: "Templates", href: "/category/templates" },
    { label: "Bundles", href: "/category/bundles" },
    { label: "Membership", href: "/membership" },
  ],
  studio: [
    { label: "About", href: "/about" },
    { label: "Coaching", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Free resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ],
  help: [
    { label: "FAQ", href: "/faq" },
    { label: "Access & delivery", href: "/faq#access" },
    { label: "Refund policy", href: "/faq#refunds" },
    { label: "Support", href: "/contact" },
  ],
};
