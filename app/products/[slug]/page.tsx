import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productBySlug, products, productById } from "@/mock/products";
import { testimonials } from "@/mock/testimonials";
import { faqs } from "@/mock/faqs";
import { formatPrice, productTypeLabel } from "@/lib/utils";
import { Section, SectionHeader } from "@/components/ui/section";
import { ProductCard } from "@/components/ui/product-card";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { CtaSection } from "@/components/ui/cta-section";
import { Check, ShieldCheck, Zap, ArrowRight, Download } from "lucide-react";
import type { Metadata } from "next";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return { title: "Product" };
  return { title: p.title, description: p.shortDescription };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();

  const related = (p.relatedProducts ?? [])
    .map((id) => productById(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const productFaqs = faqs.slice(0, 5);
  const productReviews = testimonials.filter((t) => !t.productId || t.productId === p.id).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-10 md:py-14">
          <div className="text-[13px] muted flex items-center gap-1.5">
            <Link href="/products" className="hover:text-[color:var(--ink)]">All products</Link>
            <span>/</span>
            <Link href={`/category/${p.category}`} className="hover:text-[color:var(--ink)] capitalize">{p.category}</Link>
            <span>/</span>
            <span className="text-[color:var(--ink)] truncate">{p.title}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 mt-8">
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-line">
                <Image src={p.thumbnail} alt={p.title} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" priority />
              </div>
              {p.mediaGallery && p.mediaGallery.length > 0 && (
                <div className="grid grid-cols-4 gap-3 mt-3">
                  {p.mediaGallery.slice(0, 4).map((src, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-white border border-line">
                      <Image src={src} alt="" fill sizes="15vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="chip chip-accent">{productTypeLabel(p.productType)}</span>
                {p.duration && <span className="chip">{p.duration}</span>}
                {p.level && <span className="chip capitalize">{p.level.replace("-", " ")}</span>}
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.05] mt-5">
                {p.title}
              </h1>
              <p className="prose-lede mt-4">{p.shortDescription}</p>

              <div className="mt-6 pt-6 border-t border-line flex items-baseline gap-3">
                {p.price === 0 ? (
                  <span className="font-display text-3xl font-semibold text-[color:var(--success)]">Free</span>
                ) : (
                  <>
                    <span className="font-display text-3xl md:text-4xl font-semibold tabular-nums">{formatPrice(p.price)}</span>
                    {p.compareAtPrice && (
                      <span className="muted line-through tabular-nums text-[14px]">{formatPrice(p.compareAtPrice)}</span>
                    )}
                  </>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link href="/checkout" className="btn btn-primary btn-lg">
                  {p.ctaLabel ?? (p.price === 0 ? "Download for free" : "Buy now — instant access")}{" "}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn btn-outline">Ask a question first</Link>
              </div>

              <ul className="mt-6 space-y-2.5 text-[13.5px] text-[color:var(--charcoal)]">
                <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[color:var(--ink)]" /> Secure checkout · powered by FinStore</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-[color:var(--ink)]" /> Instant access via email</li>
                <li className="flex items-center gap-2"><Download className="w-4 h-4 text-[color:var(--ink)]" /> {p.accessType === "lifetime" ? "Lifetime access & updates" : p.accessType?.replace("-", " ") ?? "Standard access"}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & includes */}
      {(p.includes || p.highlights) && (
        <Section pad="md">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16">
            {p.includes && (
              <div>
                <div className="eyebrow mb-3">What&apos;s included</div>
                <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
                  Everything you need in one buy.
                </h2>
                <ul className="mt-6 space-y-3">
                  {p.includes.map((i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-paper flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="text-[15px] text-[color:var(--charcoal)] leading-relaxed">{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {p.outcomes && (
              <div>
                <div className="eyebrow mb-3">What you leave with</div>
                <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
                  The outcomes, not just the assets.
                </h2>
                <ul className="mt-6 space-y-3">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-accent-soft flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[color:var(--accent-ink)]" />
                      </span>
                      <span className="text-[15px] text-[color:var(--charcoal)] leading-relaxed">{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {p.whoFor && (
        <Section tone="canvas" pad="md">
          <SectionHeader eyebrow="Who this is for" title="Built for creators who take their work seriously." />
          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {p.whoFor.map((w, i) => (
              <div key={i} className="card p-6">
                <div className="w-8 h-8 rounded-full bg-paper flex items-center justify-center text-[13px] font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="mt-4 text-[15px] text-[color:var(--charcoal)] leading-relaxed">{w}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {productReviews.length > 0 && (
        <Section pad="md">
          <SectionHeader eyebrow="Reviews" title="Trusted by real buyers." />
          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {productReviews.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        </Section>
      )}

      <Section tone="canvas" pad="md">
        <SectionHeader eyebrow="Frequently asked" title="Answers before you buy." />
        <FaqAccordion items={productFaqs} />
      </Section>

      {related.length > 0 && (
        <Section pad="md">
          <SectionHeader eyebrow="You may also like" title="Related from the studio." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </Section>
      )}

      <Section pad="sm">
        <CtaSection
          eyebrow="Not sure?"
          title="Ask us anything before you buy."
          description="We reply to every message. Tell us about your business and we'll help you pick the right product."
          primary={{ label: "Send a question", href: "/contact" }}
          secondary={{ label: "Book a 1:1", href: "/services" }}
          tone="light"
        />
      </Section>
    </>
  );
}
