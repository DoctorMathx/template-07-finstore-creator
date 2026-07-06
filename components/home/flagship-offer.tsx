import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { flagshipProduct } from "@/mock/products";
import { formatPrice, productTypeLabel } from "@/lib/utils";
import { ArrowRight, Check } from "lucide-react";

export function FlagshipOffer() {
  const p = flagshipProduct();
  const href = p.category === "courses" ? `/courses/${p.slug}` : `/products/${p.slug}`;

  return (
    <Section tone="canvas" pad="lg">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="eyebrow">The flagship</div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[52px] font-semibold tracking-tight leading-[1.05] mt-4">
            {p.title}
          </h2>
          <p className="prose-lede mt-5 max-w-xl">{p.fullDescription ?? p.shortDescription}</p>

          {p.highlights && (
            <ul className="mt-8 space-y-3 max-w-lg">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-white border border-line flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[color:var(--ink)]" />
                  </span>
                  <span className="text-[15px] text-[color:var(--charcoal)] leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href={href} className="btn btn-primary btn-lg">
              {p.ctaLabel ?? "See the full program"} <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="text-[14px]">
              <span className="muted">From </span>
              <span className="font-semibold tabular-nums">{formatPrice(p.price)}</span>
              {p.compareAtPrice && (
                <span className="ml-2 muted line-through tabular-nums text-[12px]">
                  {formatPrice(p.compareAtPrice)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2">
          <div className="relative">
            <div className="aspect-[5/6] relative rounded-3xl overflow-hidden bg-white border border-line">
              <Image
                src={p.thumbnail}
                alt={p.title}
                fill
                sizes="(max-width:1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 hidden md:block">
              <div className="card p-3 flex items-center gap-3 bg-white">
                <div className="chip chip-accent">{productTypeLabel(p.productType)}</div>
                {p.duration && <span className="text-[12px] muted">{p.duration}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
