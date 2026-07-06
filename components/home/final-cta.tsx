import { Section } from "@/components/ui/section";
import { CtaSection } from "@/components/ui/cta-section";

export function FinalCta() {
  return (
    <Section pad="md">
      <CtaSection
        eyebrow="Ready when you are"
        title="Build a creator business you can actually love running."
        description="Start with a free resource, join a cohort, or book a 1:1 — everything in the studio is designed to move you forward without noise."
        primary={{ label: "Explore all products", href: "/products" }}
        secondary={{ label: "Book a 1:1 session", href: "/services" }}
      />
    </Section>
  );
}
