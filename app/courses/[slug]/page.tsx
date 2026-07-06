import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, productBySlug, productById } from "@/mock/products";
import { testimonials } from "@/mock/testimonials";
import { faqs } from "@/mock/faqs";
import { siteConfig } from "@/lib/site-config";
import { productPricingOptions } from "@/mock/pricing";
import { Section, SectionHeader } from "@/components/ui/section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { PricingCard } from "@/components/ui/pricing-card";
import { CtaSection } from "@/components/ui/cta-section";
import { ProductCard } from "@/components/ui/product-card";
import { Check, Play, Award, Users, MessageCircle, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { CourseCurriculum } from "./curriculum";

export function generateStaticParams() {
  return products.filter((p) => p.category === "courses").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  return { title: p?.title ?? "Course", description: p?.shortDescription };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p || p.category !== "courses") notFound();

  const related = (p.relatedProducts ?? []).map(productById).filter(Boolean).slice(0, 3);
  const reviews = testimonials.slice(0, 6);

  return (
    <>
      {/* Course hero */}
      <section className="bg-graphite text-white">
        <div className="container-x py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 chip bg-white/10 border-white/15 text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--success)]" />
                {p.duration ?? "Self-paced course"}
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.03] mt-6">
                {p.title}
              </h1>
              <p className="text-lg text-white/75 mt-5 max-w-xl leading-relaxed">{p.fullDescription ?? p.shortDescription}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="#enroll" className="btn btn-lg bg-white text-[color:var(--ink)] hover:bg-white/90">
                  Enrol now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="#curriculum" className="btn btn-lg border border-white/25 text-white hover:bg-white/10">
                  <Play className="w-4 h-4" /> Preview curriculum
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                <div><div className="font-display text-xl font-semibold">4.9/5</div><div className="text-[12px] text-white/60">Avg. rating</div></div>
                <div><div className="font-display text-xl font-semibold tabular-nums">{p.salesCount?.toLocaleString() ?? "1,240"}</div><div className="text-[12px] text-white/60">Students</div></div>
                <div><div className="font-display text-xl font-semibold">Lifetime</div><div className="text-[12px] text-white/60">Access & updates</div></div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-black/30 border border-white/10">
                <Image src={p.thumbnail} alt={p.title} fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover opacity-95" priority />
                <button className="absolute inset-0 flex items-center justify-center group" aria-label="Preview">
                  <span className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Play className="w-6 h-6 text-[color:var(--ink)] fill-current ml-0.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor */}
      <Section pad="md">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div className="relative aspect-square w-full max-w-[320px] rounded-3xl overflow-hidden bg-canvas border border-line">
              <Image src={siteConfig.creator.portrait} alt={siteConfig.creator.name} fill sizes="320px" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="eyebrow">Your instructor</div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-3">{siteConfig.creator.name}</h2>
            <p className="text-[15.5px] muted mt-1">{siteConfig.creator.role}</p>
            <p className="prose-lede mt-5 max-w-xl">{siteConfig.creator.shortBio}</p>
            <div className="mt-6 flex items-center gap-6 flex-wrap text-[13px]">
              <span className="flex items-center gap-2"><Users className="w-4 h-4" /> {siteConfig.creator.metric}</span>
              <span className="flex items-center gap-2"><Award className="w-4 h-4" /> 6 years teaching</span>
              <span className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> Personal Q&amp;A included</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Outcomes */}
      {p.outcomes && (
        <Section tone="canvas" pad="md">
          <SectionHeader
            eyebrow="Learning outcomes"
            title="What you'll actually be able to do."
            lede="Not a laundry list of topics — concrete outcomes you'll walk away with."
          />
          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {p.outcomes.map((o, i) => (
              <div key={i} className="card p-6 md:p-7">
                <div className="text-[13px] muted">Outcome {String(i + 1).padStart(2, "0")}</div>
                <p className="mt-3 text-[16px] font-medium leading-snug text-[color:var(--ink)]">{o}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Curriculum */}
      <Section pad="md" id="curriculum">
        <SectionHeader
          eyebrow="Curriculum"
          title="Nine modules. Zero filler."
          lede="Every lesson exists because it changes what you can do next."
        />
        {p.modules && <CourseCurriculum modules={p.modules} />}
      </Section>

      {/* Who for */}
      {p.whoFor && (
        <Section tone="canvas" pad="md">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <div className="eyebrow">Who this is for</div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-3 leading-tight">
                Built for creators ready to sell their expertise well.
              </h2>
            </div>
            <div>
              <ul className="space-y-4">
                {p.whoFor.map((w) => (
                  <li key={w} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-white border border-line flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="text-[15px] text-[color:var(--charcoal)] leading-relaxed">{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      {/* Reviews */}
      <Section pad="md">
        <SectionHeader eyebrow="Student stories" title="Loved by 2,140+ students so far." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {reviews.map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section tone="canvas" pad="md" id="enroll">
        <SectionHeader
          eyebrow="Enrol"
          title="Pick the way you'd like to learn."
          lede="Same course, three ways to join. Team pricing available on request."
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {productPricingOptions.map((opt) => (
            <PricingCard key={opt.id} {...opt} interval="one-time" href="/checkout" />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section pad="md">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Frequently asked" title="Everything students usually ask." />
            <Link href="/faq" className="btn btn-outline">Full FAQ</Link>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={faqs.slice(0, 6)} />
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="canvas" pad="md">
          <SectionHeader eyebrow="Related" title="Pair with these from the studio." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {related.map((r) => r && <ProductCard key={r.id} product={r} />)}
          </div>
        </Section>
      )}

      <Section pad="sm">
        <CtaSection
          eyebrow="One good decision"
          title="Enrol today. Start tonight."
          description="Lifetime access, private Q&A, and a real community. Refundable in the first 7 days if it's not for you."
          primary={{ label: "Enrol in the blueprint", href: "/checkout" }}
          secondary={{ label: "Ask a question", href: "/contact" }}
        />
      </Section>
    </>
  );
}
