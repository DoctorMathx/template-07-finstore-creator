import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { ProductCard } from "@/components/ui/product-card";
import { featuredProducts } from "@/mock/products";
import { ArrowRight } from "lucide-react";

export function FeaturedGrid() {
  const items = featuredProducts().slice(0, 6);
  return (
    <Section tone="canvas" pad="lg">
      <SectionHeader
        eyebrow="Featured this month"
        title="Curated by the studio"
        lede="A short, honest edit of what's selling and what we're proud of right now."
        action={
          <Link href="/products" className="btn btn-outline btn-sm">
            See all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Section>
  );
}
