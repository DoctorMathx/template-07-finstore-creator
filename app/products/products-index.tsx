"use client";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ui/product-card";
import { CollectionChip } from "@/components/ui/collection-chip";
import { products } from "@/mock/products";
import { collections } from "@/mock/collections";
import type { Product, ProductCategory } from "@/lib/types";
import { Search, SlidersHorizontal } from "lucide-react";

type Sort = "featured" | "newest" | "price-asc" | "price-desc" | "popular";

export function ProductsIndex() {
  const [cat, setCat] = useState<"all" | ProductCategory>("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [q, setQ] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const filtered: Product[] = useMemo(() => {
    let list = [...products];
    if (cat !== "all") list = list.filter((p) => p.category === cat);
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (p) => p.title.toLowerCase().includes(s) || p.shortDescription.toLowerCase().includes(s)
      );
    }
    if (maxPrice != null) list = list.filter((p) => p.price <= maxPrice);
    switch (sort) {
      case "newest":
        list.sort((a, b) => (b.badge === "new" ? 1 : 0) - (a.badge === "new" ? 1 : 0));
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        list.sort((a, b) => (b.salesCount ?? 0) - (a.salesCount ?? 0));
        break;
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  }, [cat, sort, q, maxPrice]);

  return (
    <>
      {/* Page hero */}
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-14 md:py-20">
          <div className="eyebrow">The full store</div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.05] mt-4 max-w-3xl">
            Every product from the studio, in one calm place.
          </h1>
          <p className="prose-lede mt-5 max-w-xl">
            Courses, ebooks, templates, memberships, coaching and services. Filter by what you&apos;re
            looking for or search across the store.
          </p>
        </div>
      </section>

      {/* Controls */}
      <section className="sticky top-16 z-30 bg-white/85 backdrop-blur-md border-b border-line">
        <div className="container-x py-4 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <div className="flex items-center gap-2 flex-1 -mx-2 px-2 overflow-x-auto no-scrollbar">
            <CollectionChip href="#" label="All" active={cat === "all"} />
            {collections.map((c) => (
              <button key={c.slug} onClick={() => setCat(c.slug)} className="contents">
                <CollectionChip href="#" label={c.eyebrow} active={cat === c.slug} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search"
                className="input py-2 pl-9 text-[13.5px] w-44"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="input py-2 text-[13.5px] w-40"
              aria-label="Sort"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="popular">Most popular</option>
              <option value="price-asc">Price: low → high</option>
              <option value="price-desc">Price: high → low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Reset chip / active filters */}
      <div className="container-x pt-6 flex items-center gap-2 flex-wrap">
        <span className="chip"><SlidersHorizontal className="w-3 h-3" /> {filtered.length} products</span>
        {cat !== "all" && (
          <button onClick={() => setCat("all")} className="chip chip-accent">
            {collections.find((c) => c.slug === cat)?.eyebrow} · clear
          </button>
        )}
        {maxPrice != null && (
          <button onClick={() => setMaxPrice(null)} className="chip chip-accent">
            Under ₦{maxPrice.toLocaleString()} · clear
          </button>
        )}
        {maxPrice == null && (
          <button onClick={() => setMaxPrice(50000)} className="chip">Under ₦50,000</button>
        )}
      </div>

      {/* Grid */}
      <div className="container-x py-10 md:py-14">
        {filtered.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-line rounded-3xl">
            <p className="font-display text-2xl font-semibold">Nothing matches your filters.</p>
            <p className="muted mt-2 text-[14px]">Try clearing filters or searching a different term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
