import { Section, SectionHeader } from "@/components/ui/section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { faqs } from "@/mock/faqs";
import Link from "next/link";

export function FaqHome() {
  return (
    <Section tone="canvas" pad="lg">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Frequently asked"
            title="Answers to what most creators ask before buying."
            lede="Access, payment, refunds, and how everything works together."
          />
          <Link href="/faq" className="btn btn-outline">Read the full FAQ</Link>
        </div>
        <div className="lg:col-span-7">
          <FaqAccordion items={faqs.slice(0, 6)} />
        </div>
      </div>
    </Section>
  );
}
