import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/ui/section";
import { PricingCard } from "@/components/ui/pricing-card";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { CtaSection } from "@/components/ui/cta-section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { servicePackages } from "@/mock/pricing";
import { testimonials } from "@/mock/testimonials";
import { faqs } from "@/mock/faqs";
import { siteConfig } from "@/lib/site-config";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "1:1 Coaching & Services",
  description:
    "Private strategy sessions, audits, and 4-week sprints for creators, coaches and consultants who want a real conversation.",
};

const STEPS = [
  { n: "01", title: "Send a short brief", body: "Tell us where you are and what you're trying to move forward. Two paragraphs is enough." },
  { n: "02", title: "Pick a session", body: "We suggest the right package for your moment — most people start with a Strategy Intensive." },
  { n: "03", title: "Meet & work", body: "Show up with your real work and questions. Leave with a plan, decisions, and next steps." },
  { n: "04", title: "Follow through", body: "Async follow-up is included on most packages. You're not on your own after the call." },
];

const FIT = [
  "You're a solo creator, coach or consultant",
  "You're mid-flight on a launch, product, or repositioning",
  "You want a senior thinking partner, not a course",
  "You value calm, honest, useful conversation",
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="eyebrow">1:1 with the studio</div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.03] mt-4">
                Sit with a senior. Leave with a plan you&apos;ll actually use.
              </h1>
              <p className="prose-lede mt-5 max-w-xl">
                Private, high-signal sessions for creators, coaches and consultants — designed for
                one real conversation instead of ten fast ones.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#packages" className="btn btn-primary btn-lg">See the packages <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/contact" className="btn btn-outline btn-lg">Book a discovery call</Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-line">
                <Image
                  src="/img/women-collaborating.png"
                  alt="A coaching session in progress"
                  fill sizes="(max-width:1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section pad="md" id="packages">
        <SectionHeader
          eyebrow="Ways to work together"
          title="Three focused ways to bring the studio to your business."
          lede="From a single 60-minute call to a 4-week engagement, every package is designed to leave you with something concrete."
        />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl">
          {servicePackages.map((s) => (
            <PricingCard
              key={s.id}
              name={s.name}
              price={s.price}
              interval="one-time"
              tagline={s.tagline}
              duration={s.duration}
              features={s.features}
              cta={s.cta}
              featured={s.featured}
              href="/contact"
            />
          ))}
        </div>
      </Section>

      <Section tone="canvas" pad="md">
        <SectionHeader eyebrow="How it works" title="A calm, four-step process." />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {STEPS.map((s) => (
            <div key={s.n} className="card p-6 md:p-7">
              <div className="font-display text-[28px] font-semibold tracking-tight muted">{s.n}</div>
              <h3 className="font-display text-lg font-semibold mt-3">{s.title}</h3>
              <p className="text-[14.5px] text-[color:var(--charcoal)] leading-relaxed mt-2">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section pad="md">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <div className="eyebrow">Ideal fit</div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-tight mt-3">
              Best when at least three of these are true.
            </h2>
          </div>
          <ul className="space-y-4">
            {FIT.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[color:var(--ink)] mt-0.5 shrink-0" />
                <span className="text-[15px] text-[color:var(--charcoal)]">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="canvas" pad="md">
        <SectionHeader eyebrow="Client stories" title="What people say after working together." />
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.slice(2, 5).map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>
      </Section>

      <Section pad="md">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="FAQ" title="What clients usually ask before booking." />
          </div>
          <div className="lg:col-span-7"><FaqAccordion items={faqs.slice(1, 6)} /></div>
        </div>
      </Section>

      <Section pad="sm">
        <CtaSection
          title="Book a discovery call."
          description="A short, no-pressure conversation to see if we're the right fit."
          primary={{ label: "Book a discovery call", href: "/contact" }}
          secondary={{ label: "See all packages", href: "#packages" }}
        />
      </Section>
    </>
  );
}
