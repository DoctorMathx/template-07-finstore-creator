import Image from "next/image";
import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, productTypeLabel, cn } from "@/lib/utils";

export function ProductCard({ product, variant = "default" }: { product: Product; variant?: "default" | "flat" }) {
  const isCourse = product.category === "courses";
  const href = isCourse ? `/courses/${product.slug}` : `/products/${product.slug}`;
  const isFree = product.price === 0;

  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col overflow-hidden",
        variant === "default" ? "card" : "border-t border-line pt-4"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl bg-canvas">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="chip bg-white/95 backdrop-blur-sm text-[color:var(--ink)]">
            {productTypeLabel(product.productType)}
          </span>
          {product.badge && (
            <span className={cn("badge", `badge-${product.badge === "bestseller" ? "best" : product.badge}`)}>
              {product.badge === "bestseller" ? "Bestseller" : product.badge === "free" ? "Free" : product.badge === "live" ? "Live" : "New"}
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="font-display text-[17px] font-semibold leading-snug tracking-tight text-[color:var(--ink)]">
          {product.title}
        </h3>
        <p className="text-[13.5px] text-[color:var(--charcoal)] line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-3 flex items-end justify-between border-t border-line">
          <div>
            {isFree ? (
              <span className="text-[15px] font-semibold text-[color:var(--success)]">Free</span>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="text-[15px] font-semibold tabular-nums">{formatPrice(product.price)}</span>
                {product.compareAtPrice && (
                  <span className="text-[12px] muted line-through tabular-nums">{formatPrice(product.compareAtPrice)}</span>
                )}
              </div>
            )}
            {product.rating && (
              <div className="flex items-center gap-1 mt-1 text-[11.5px] muted">
                <Star className="w-3 h-3 fill-current text-[color:var(--warn)]" />
                <span className="tabular-nums">{product.rating.toFixed(1)}</span>
                {product.salesCount && <span className="muted">· {product.salesCount.toLocaleString()} sold</span>}
              </div>
            )}
          </div>
          <div className="w-9 h-9 rounded-full bg-paper flex items-center justify-center text-[color:var(--ink)] group-hover:bg-[color:var(--ink)] group-hover:text-white transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
