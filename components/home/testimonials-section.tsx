import { Section, SectionHeader } from "@/components/ui/section";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { testimonials } from "@/mock/testimonials";

export function TestimonialsSection() {
  return (
    <Section tone="graphite" pad="lg">
      <SectionHeader
        eyebrow="What creators say"
        title="Serious work, quietly loved."
        lede="Not screenshots of tweets — real words from real students, coaches, and readers."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {testimonials.slice(0, 6).map((t) => (
          <TestimonialCard key={t.id} t={t} tone="dark" />
        ))}
      </div>
    </Section>
  );
}
