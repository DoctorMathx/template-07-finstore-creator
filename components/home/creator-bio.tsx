import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/lib/site-config";
import { ArrowRight } from "lucide-react";

export function CreatorBio() {
  return (
    <Section pad="lg">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-canvas border border-line">
            <Image
              src={siteConfig.creator.portrait}
              alt={siteConfig.creator.name}
              fill
              sizes="(max-width:1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="eyebrow">About the studio</div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[48px] font-semibold tracking-tight leading-[1.05] mt-4">
            Practical, senior work — from a studio that respects your time.
          </h2>
          <p className="prose-lede mt-5 max-w-xl">
            {siteConfig.creator.shortBio}
          </p>
          <div className="mt-8 grid sm:grid-cols-3 gap-6">
            <Stat value="9,400+" label="Students & members" />
            <Stat value="34" label="Countries served" />
            <Stat value="4.9 / 5" label="Average rating" />
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/about" className="btn btn-primary">
              Read the story <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/services" className="btn btn-outline">
              Work with {siteConfig.creator.name.split(" ")[0]}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="pt-5 border-t border-line">
      <div className="font-display text-2xl md:text-3xl font-semibold tracking-tight tabular-nums">{value}</div>
      <div className="text-[13px] muted mt-1">{label}</div>
    </div>
  );
}
