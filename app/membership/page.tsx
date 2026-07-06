import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/ui/section";
import { PricingCard } from "@/components/ui/pricing-card";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { CtaSection } from "@/components/ui/cta-section";
import { membershipTiers } from "@/mock/pricing";
import { testimonials } from "@/mock/testimonials";
import { faqs } from "@/mock/faqs";
import { Users, MessageCircle, Video, BookOpen, Calendar, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "The Inner Studio Membership",
  description:
    "A monthly membership for serious creators. Live workshops, templates, and a quiet moderated community.",
};

const BENEFITS = [
  { icon: Video, title: "Two live workshops monthly", body: "90-minute working sessions on positioning, launches, pricing, and content." },
  { icon: BookOpen, title: "Full template & swipe vault", body: "Every template, playbook and script from the studio — updated monthly." },
  { icon: MessageCircle, title: "Office hours & feedback", body: "Bring your work to a quiet room. Get senior feedback in the same week." },
  { icon: Users, title: "Small, moderated community", body: "Under 500 members. No noise, no promo, no pitch decks. Just work." },
  { icon: Calendar, title: "Yearly live event", body: "Annual members get a free seat at the Studio Sessions live event." },
];

export default function MembershipPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-canvas border-b border-line">
        <div className="container-x py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="chip"><span className="w-1.5 h-1.5 rounded-full bg-[color:var(--success)]" /> 640 members · Open</div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-[72px] font-semibold tracking-tight leading-[1.02] mt-6">
                A quiet room to build a real creator business.
              </h1>
              <p className="prose-lede mt-6 max-w-xl">
                The Inner Studio is a monthly membership for creators, coaches, and educators who want to
                grow without the noise. Two live workshops a month, a full template vault, and a
                moderated community that takes your work seriously.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="#pricing" className="btn btn-primary btn-lg">Join the studio <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/contact" className="btn btn-outline btn-lg">Ask about the studio</Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-white border border-line">
                <Image
                  src="/img/women-lounge.png"
                  alt="Members at work"
                  fill sizes="(max-width:1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section pad="md">
        <SectionHeader
          eyebrow="What members get monthly"
          title="A steady rhythm of work, feedback, and progress."
          lede="Everything is designed to fit around a real creator business, not add to your calendar."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="card p-6 md:p-7">
                <div className="w-11 h-11 rounded-xl bg-paper flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[color:var(--ink)]" />
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight mt-5">{b.title}</h3>
                <p className="text-[14.5px] text-[color:var(--charcoal)] leading-relaxed mt-2">{b.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section tone="canvas" pad="md">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">Recent workshops</div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-3 leading-tight">
              A peek at the archive.
            </h2>
            <p className="prose-lede mt-4 max-w-md">Members get every replay, plus notes, transcripts and templates from every workshop.</p>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {[
              { title: "Repricing without repositioning", date: "May 12" },
              { title: "The quiet launch playbook", date: "Apr 28" },
              { title: "Designing a lean membership", date: "Apr 14" },
              { title: "A calmer content calendar", date: "Mar 30" },
              { title: "How to sell a service like a product", date: "Mar 16" },
            ].map((w) => (
              <div key={w.title} className="card p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[12px] muted">Workshop · {w.date}</div>
                  <div className="font-display text-[16px] md:text-[18px] font-medium mt-1">{w.title}</div>
                </div>
                <span className="chip">Members only</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section pad="md">
        <SectionHeader eyebrow="Members say" title="A room worth showing up for." />
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.slice(0, 3).map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>
      </Section>

      <Section tone="canvas" pad="md" id="pricing">
        <SectionHeader
          eyebrow="Membership pricing"
          title="Simple pricing. Cancel anytime."
          lede="Two months free if you go annual. Team pricing for small studios."
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {membershipTiers.map((t) => (
            <PricingCard key={t.id} {...t} href="/checkout" />
          ))}
        </div>
      </Section>

      <Section pad="md">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="FAQ" title="Membership questions, answered." />
          </div>
          <div className="lg:col-span-7"><FaqAccordion items={faqs.slice(2, 8)} /></div>
        </div>
      </Section>

      <Section pad="sm">
        <CtaSection
          title="Join the studio this month."
          description="A quiet, ongoing space to build the creator business you actually want."
          primary={{ label: "Join monthly", href: "/checkout" }}
          secondary={{ label: "Join annually — save 2 months", href: "/checkout" }}
        />
      </Section>
    </>
  );
}
