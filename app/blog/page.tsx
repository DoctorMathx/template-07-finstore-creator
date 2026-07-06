import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/ui/section";
import { BlogCard } from "@/components/ui/blog-card";
import { posts } from "@/mock/posts";
import { LeadCapture } from "@/components/ui/lead-capture";

export const metadata: Metadata = {
  title: "Journal",
  description: "Articles, videos and podcast conversations on building a calm creator business.",
};

const TOPICS = ["All", "Launches", "Pricing", "Products", "Money", "Membership", "Podcast"];

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-16 md:py-24 max-w-4xl">
          <div className="eyebrow">Journal</div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.03] mt-4">
            Ideas, playbooks, and long-form thinking.
          </h1>
          <p className="prose-lede mt-5 max-w-2xl">
            Weekly essays on running a calm creator business — plus short videos and podcast
            conversations from the studio.
          </p>
        </div>
      </section>

      <div className="container-x pt-10 flex items-center gap-2 flex-wrap">
        {TOPICS.map((t, i) => (
          <span key={t} className={`chip ${i === 0 ? "chip-dark" : ""}`}>{t}</span>
        ))}
      </div>

      <Section pad="md">
        <BlogCard post={featured} size="lg" />
      </Section>

      <Section tone="canvas" pad="md">
        <SectionHeader eyebrow="Recent" title="More from the journal." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      <Section pad="md">
        <LeadCapture
          eyebrow="Subscribe"
          title="One thoughtful email every Sunday."
          description="Get new essays, playbooks, and studio updates in your inbox. No hype, no promo overload."
          cta="Subscribe"
        />
      </Section>
    </>
  );
}
