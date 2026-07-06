import { Section, SectionHeader } from "@/components/ui/section";
import { Target, TrendingUp, Compass, Clock, Users, Sparkles } from "lucide-react";

const OUTCOMES = [
  {
    icon: Target,
    title: "A clear, confident offer",
    body: "Position, price, and package your expertise so the right people say yes without a discount.",
  },
  {
    icon: TrendingUp,
    title: "Predictable, calm revenue",
    body: "Move beyond one-off launches with memberships, evergreen offers, and recurring income.",
  },
  {
    icon: Compass,
    title: "A practical growth system",
    body: "One repeatable playbook for content, launches, and delivery — not a stack of tools.",
  },
  {
    icon: Clock,
    title: "Fewer hours, better work",
    body: "Ship more with less noise. Templates, workflows, and rituals designed for solo creators.",
  },
  {
    icon: Users,
    title: "An audience that trusts you",
    body: "Build a small, loyal audience that reads, buys, and recommends — for years, not quarters.",
  },
  {
    icon: Sparkles,
    title: "A brand you're proud of",
    body: "Presence, story, and taste — not just a landing page. A studio, not a shop.",
  },
];

export function Outcomes() {
  return (
    <Section pad="lg">
      <SectionHeader
        eyebrow="What you leave with"
        title="Real outcomes, not just products."
        lede="Every offer in the studio is built around one thing: what changes for you after you use it."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {OUTCOMES.map((o) => {
          const Icon = o.icon;
          return (
            <div key={o.title} className="card p-6 md:p-7">
              <div className="w-11 h-11 rounded-xl bg-paper flex items-center justify-center">
                <Icon className="w-5 h-5 text-[color:var(--ink)]" />
              </div>
              <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight mt-5">{o.title}</h3>
              <p className="text-[14.5px] text-[color:var(--charcoal)] leading-relaxed mt-2">{o.body}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
