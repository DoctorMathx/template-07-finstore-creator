import { notFound } from "next/navigation";
import Link from "next/link";
import { collections, collectionBySlug } from "@/mock/collections";
import { productsByCategory } from "@/mock/products";
import { ProductCard } from "@/components/ui/product-card";
import { CollectionChip } from "@/components/ui/collection-chip";
import { CtaSection } from "@/components/ui/cta-section";
import type { Metadata } from "next";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = collectionBySlug(slug);
  return { title: c?.title ?? "Category", description: c?.description };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = collectionBySlug(slug);
  if (!c) notFound();
  const items = productsByCategory(c.slug);

  return (
    <>
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-14 md:py-20">
          <div className="text-[13px] muted">
            <Link href="/products" className="hover:text-[color:var(--ink)]">All products</Link>
            <span className="mx-1.5">/</span>
            <span className="text-[color:var(--ink)] capitalize">{c.eyebrow}</span>
          </div>
          <div className="eyebrow mt-6">{c.eyebrow}</div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.05] mt-4 max-w-3xl">
            {c.title}
          </h1>
          <p className="prose-lede mt-5 max-w-2xl">{c.description}</p>

          <div className="mt-8 flex items-center gap-2 flex-wrap">
            <CollectionChip href="/products" label="All products" />
            {collections.map((col) => (
              <CollectionChip
                key={col.slug}
                href={`/category/${col.slug}`}
                label={col.eyebrow}
                active={col.slug === c.slug}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="container-x py-10 md:py-14">
        {items.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-line rounded-3xl">
            <p className="font-display text-2xl font-semibold">Coming soon.</p>
            <p className="muted mt-2 text-[14px]">We&apos;re preparing something for this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      <div className="container-x pb-24">
        <CtaSection
          eyebrow="Can't find it?"
          title={`Looking for something else in ${c.eyebrow.toLowerCase()}?`}
          description="Tell us what you're building. We'll point you at the right product — or make it."
          primary={{ label: "Contact the studio", href: "/contact" }}
          tone="light"
        />
      </div>
    </>
  );
}
