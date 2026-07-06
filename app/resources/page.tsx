import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/section";
import { LeadCapture } from "@/components/ui/lead-capture";
import { Download, PlayCircle, FileText, ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Free resources",
  description: "Free guides, checklists, and mini-lessons from the studio.",
};

const RESOURCES = [
  {
    icon: FileText,
    title: "The 12-Page Launch Checklist",
    kind: "PDF · Free",
    body: "A printable, printable checklist for shipping your next launch without missing the important details.",
    href: "/products/launch-checklist-free",
    cover: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: BookOpen,
    title: "Pricing Without Guilt — sample chapter",
    kind: "Sample · Free",
    body: "The first chapter of the pricing field guide, free to read online.",
    href: "/products/pricing-without-guilt",
    cover: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: PlayCircle,
    title: "A calmer launch — 22-min video",
    kind: "Video · Free",
    body: "A short talk on why the loud playbooks don't work anymore, and what to do instead.",
    href: "#",
    cover: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Download,
    title: "Studio content calendar (Lite)",
    kind: "Sheet · Free",
    body: "A lightweight version of the studio's premium content calendar template.",
    href: "/products/content-studio-calendar",
    cover: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: FileText,
    title: "The membership design brief",
    kind: "PDF · Free",
    body: "A short brief to help you design (or prune) your first membership offer.",
    href: "#",
    cover: "/img/women-tech.png",
  },
  {
    icon: PlayCircle,
    title: "The quiet launch webinar (excerpt)",
    kind: "Video · Free",
    body: "The first 20 minutes of the studio's popular Quiet Launch webinar, free to watch.",
    href: "/products/quiet-launch-webinar",
    cover: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&w=900&q=80",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-16 md:py-24 max-w-4xl">
          <div className="eyebrow">Free resources</div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.03] mt-4">
            Useful, free things from the studio.
          </h1>
          <p className="prose-lede mt-5 max-w-2xl">
            A short shelf of free guides, videos and templates. No email wall on most — grab what
            looks useful.
          </p>
        </div>
      </section>

      <Section pad="md">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESOURCES.map((r) => {
            const Icon = r.icon;
            return (
              <Link href={r.href} key={r.title} className="card overflow-hidden group flex flex-col">
                <div className="relative aspect-[4/3] bg-canvas overflow-hidden">
                  <Image src={r.cover} alt={r.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <div className="absolute top-3 left-3 chip bg-white/95 backdrop-blur-sm">
                    <Icon className="w-3.5 h-3.5" /> {r.kind}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-lg font-semibold leading-snug">{r.title}</h3>
                  <p className="text-[14px] text-[color:var(--charcoal)] leading-relaxed mt-2 flex-1">{r.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-[color:var(--ink)] group-hover:gap-2 transition-all">
                    Get it <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section tone="canvas" pad="md">
        <LeadCapture
          eyebrow="Newsletter"
          title="One thoughtful email every Sunday."
          description="Get first access to new resources, essays, and studio drops. Unsubscribe any time."
          cta="Subscribe"
        />
      </Section>
    </>
  );
}
