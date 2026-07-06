import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/ui/section";
import { CtaSection } from "@/components/ui/cta-section";
import { siteConfig } from "@/lib/site-config";
import { pressLogos } from "@/mock/testimonials";

export const metadata: Metadata = {
  title: "About the studio",
  description:
    "Studio Ada is a creator studio for practical, senior work — courses, memberships, and 1:1 coaching for creators across Africa.",
};

const VALUES = [
  { title: "Calm over hype", body: "Nothing we make relies on urgency, countdowns, or manufactured pressure." },
  { title: "Craft over volume", body: "Fewer, better products. Every launch earns its place." },
  { title: "Practical over performative", body: "Everything ships with something you can actually use tomorrow." },
  { title: "African by default", body: "Built in Lagos, for creators everywhere on the continent — and beyond." },
];

const TIMELINE = [
  { year: "2019", title: "First ebook", body: "Sold 300 copies in a month. The studio was accidentally born." },
  { year: "2021", title: "First cohort", body: "Ran the first live cohort with 42 students across four countries." },
  { year: "2023", title: "The Inner Studio", body: "Launched the members-only studio for serious creators." },
  { year: "2025", title: "9,400 students", body: "Studio students shipped over 2,000 products of their own." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-16 md:py-24">
          <div className="eyebrow">About the studio</div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[72px] font-semibold tracking-tight leading-[1.02] mt-4 max-w-4xl">
            A quiet studio for creators who want to do serious work.
          </h1>
          <p className="prose-lede mt-6 max-w-2xl">
            {siteConfig.brand.name} is a small studio building courses, templates, memberships, and 1:1
            coaching for creators, coaches and educators across Africa. Everything we make earns its
            place in your business.
          </p>
        </div>
      </section>

      <Section pad="md">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-canvas border border-line">
              <Image src={siteConfig.creator.portrait} alt={siteConfig.creator.name} fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="eyebrow">The story</div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-tight mt-3">
              Started as a Notion doc. Grew into a studio.
            </h2>
            <div className="prose-lede mt-6 space-y-5 max-w-xl">
              <p>
                The studio began as a private document I&apos;d share with friends launching their first
                digital product. It kept getting longer and more useful, until it stopped being a doc
                and became a business.
              </p>
              <p>
                Six years later, {siteConfig.brand.name} is a small, careful studio with students in 34
                countries. We&apos;ve chosen to stay small on purpose — small enough to still care about
                every product we ship and every person who buys.
              </p>
              <p>Everything we make is built around one belief: creators deserve calm, high-craft tools that respect their time and their audience.</p>
            </div>
          </div>
        </div>
      </Section>

      <div className="container-x">
        <div className="relative aspect-[21/9] rounded-3xl overflow-hidden bg-canvas border border-line">
          <Image
            src="/img/team-boardroom.png"
            alt="The studio team at work"
            fill
            sizes="(max-width:1024px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      </div>

      <Section tone="canvas" pad="md">
        <SectionHeader eyebrow="What we believe" title="Four things we don't compromise on." />
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {VALUES.map((v, i) => (
            <div key={v.title} className="card p-7">
              <div className="font-display text-[26px] font-semibold tabular-nums muted">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="font-display text-xl font-semibold mt-3">{v.title}</h3>
              <p className="text-[15px] text-[color:var(--charcoal)] leading-relaxed mt-2">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section pad="md">
        <SectionHeader eyebrow="Milestones" title="A short timeline." />
        <div className="grid md:grid-cols-4 gap-6">
          {TIMELINE.map((t) => (
            <div key={t.year} className="pt-6 border-t border-line">
              <div className="font-display text-2xl font-semibold tabular-nums">{t.year}</div>
              <div className="mt-2 font-medium text-[color:var(--ink)]">{t.title}</div>
              <p className="text-[14px] text-[color:var(--charcoal)] leading-relaxed mt-2">{t.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="canvas" pad="md">
        <div className="text-center">
          <div className="eyebrow mb-4">As mentioned in</div>
          <div className="flex items-center justify-center gap-x-10 gap-y-4 flex-wrap">
            {pressLogos.map((l) => (
              <span key={l} className="font-display text-lg font-medium tracking-tight muted">{l}</span>
            ))}
          </div>
        </div>
      </Section>

      <Section pad="sm">
        <CtaSection
          eyebrow="Work with us"
          title="Ready to build something you're proud of?"
          description="Start with a free resource, join the studio, or book a 1:1 session."
          primary={{ label: "Browse the studio", href: "/products" }}
          secondary={{ label: "Work with Ada", href: "/services" }}
        />
      </Section>
      <div className="pb-24" />
      <Link href="#" className="sr-only">top</Link>
    </>
  );
}
