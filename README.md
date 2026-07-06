# FinStore Creator Studio — Template 07

A premium, flexible creator-commerce template for FinStore. One template system that adapts to
courses, digital products, memberships, coaching, services, webinars, bundles, and events.

Built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## What's inside

- **14 pages**: Home, Products, Product Detail, Course Landing, Membership, Services, About,
  Contact, Blog, FAQ, Resources, Category, Checkout, Thank-You.
- **Data-driven homepage** — reorder or toggle modules per store via `lib/site-config.ts`.
- **Reusable design system** — typography (Sora + Inter), spacing scale, buttons, cards, chips,
  badges, sections, pricing cards, testimonial cards, FAQ accordion, lead capture, CTA banners.
- **Product model** built for the full creator economy: ebooks, PDFs, templates, Notion templates,
  spreadsheets, digital downloads, video/audio courses, cohorts, webinars, memberships, coaching,
  consultations, services, bundles, and events.
- **Filtering & sort** across the whole storefront with category chips and sort options.

## Home modes

Switch `siteConfig.home.mode` and reorder `siteConfig.home.modules` to change the storefront
personality without touching component code. Supports:

1. `course-first` — flagship course + curriculum-heavy blocks
2. `digital-products` — product grid & bundles led
3. `coaching` — services + testimonials led
4. `membership` — recurring value led
5. `mixed` — the default balanced storefront
6. `services-plus` — services + digital products

## Run it

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Customising

- **Brand & creator**: `lib/site-config.ts`
- **Products**: `mock/products.ts`
- **Testimonials**: `mock/testimonials.ts`
- **FAQs**: `mock/faqs.ts`
- **Blog & resources**: `mock/posts.ts`
- **Pricing tiers & packages**: `mock/pricing.ts`
- **Navigation**: `mock/navigation.ts`
- **Design tokens**: `app/globals.css` (`:root` custom properties)

Every page reads from these files — swap the data, keep the design.
