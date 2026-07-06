import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { faqs } from "@/mock/faqs";
import { siteConfig } from "@/lib/site-config";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the studio. We reply within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-16 md:py-24 max-w-4xl">
          <div className="eyebrow">Contact</div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.03] mt-4">
            Tell us what you&apos;re working on.
          </h1>
          <p className="prose-lede mt-5 max-w-2xl">
            We read every message. General inquiries, product questions, or a real conversation about
            your business — we&apos;re happy to talk.
          </p>
        </div>
      </section>

      <Section pad="md">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="space-y-6">
              <InfoRow icon={Mail} label="Email" value={siteConfig.brand.email} href={`mailto:${siteConfig.brand.email}`} />
              <InfoRow icon={MessageCircle} label="WhatsApp" value={siteConfig.brand.whatsapp} href={`https://wa.me/${siteConfig.brand.whatsapp.replace(/\D/g, "")}`} />
              <InfoRow icon={MapPin} label="Studio" value={siteConfig.brand.city} />
              <InfoRow icon={Clock} label="Response time" value="Within one business day" />
            </div>
            <div className="mt-10 p-6 rounded-2xl border border-line bg-canvas">
              <div className="eyebrow mb-3">For business inquiries</div>
              <p className="text-[14.5px] text-[color:var(--charcoal)] leading-relaxed">
                Partnerships, brand collabs, and speaking requests — email{" "}
                <a href={`mailto:${siteConfig.brand.email}`} className="text-[color:var(--ink)] underline underline-offset-4">
                  {siteConfig.brand.email}
                </a>{" "}
                with the subject line <span className="font-medium">&ldquo;Business&rdquo;</span> and a short brief.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Section>

      <Section tone="canvas" pad="md">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Quick answers" title="Before you write to us, these might help." />
            <Link href="/faq" className="btn btn-outline">See full FAQ</Link>
          </div>
          <div className="lg:col-span-7"><FaqAccordion items={faqs.slice(0, 5)} /></div>
        </div>
      </Section>
    </>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <div className="w-11 h-11 rounded-xl bg-paper flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-[color:var(--ink)]" />
      </div>
      <div>
        <div className="text-[12px] muted">{label}</div>
        <div className="text-[15.5px] font-medium text-[color:var(--ink)]">{value}</div>
      </div>
    </>
  );
  if (href) return <a href={href} className="flex items-center gap-4 group hover:opacity-90">{content}</a>;
  return <div className="flex items-center gap-4">{content}</div>;
}
