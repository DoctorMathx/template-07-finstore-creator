"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { ProductCard } from "@/components/ui/product-card";
import { products } from "@/mock/products";
import { collections } from "@/mock/collections";
import { ArrowRight } from "lucide-react";
import type { ProductCategory } from "@/lib/types";

const TABS: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "courses", label: "Courses" },
  { id: "downloads", label: "Downloads" },
  { id: "templates", label: "Templates" },
  { id: "memberships", label: "Memberships" },
  { id: "coaching", label: "Coaching" },
  { id: "webinars", label: "Webinars" },
  { id: "services", label: "Services" },
  { id: "bundles", label: "Bundles" },
];

export function ProductTypeTabs() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("all");

  const filtered = useMemo(() => {
    const base = active === "all" ? products : products.filter((p) => p.category === active);
    return base.slice(0, 6);
  }, [active]);

  const collection = collections.find((c) => c.slug === active);

  return (
    <Section pad="lg">
      <SectionHeader
        eyebrow="Browse the studio"
        title="Everything a modern creator sells, in one calm store."
        lede="From ebooks to cohorts, memberships to 1:1 sessions — the studio is built for the full range of creator commerce."
        action={
          <Link href="/products" className="btn btn-outline btn-sm">
            All products <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      <div className="-mx-2 overflow-x-auto pb-2 mb-8 md:mb-10 no-scrollbar">
        <div className="px-2 flex items-center gap-2 min-w-max">
          {TABS.map((t) => {
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`chip transition-colors ${
                  isActive ? "chip-dark" : "hover:border-[color:var(--ink)] hover:text-[color:var(--ink)]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {collection && (
        <p className="text-[14px] muted mb-8 max-w-2xl">{collection.description}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Section>
  );
}
