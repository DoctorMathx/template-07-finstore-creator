import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { flagshipProduct } from "@/mock/products";
import { formatPrice, productTypeLabel } from "@/lib/utils";

export function HeroSection() {
  const flagship = flagshipProduct();
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 -z-10 grid-bg opacity-40 pointer-events-none" />
      <div className="container-x pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 chip">
              <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--success)]" />
              Spring cohort · Now enrolling
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-semibold tracking-tight leading-[1.02] mt-6">
              A quieter way to build a{" "}
              <span className="italic font-normal text-[color:var(--charcoal)]">creator business</span>{" "}
              you&apos;re proud of.
            </h1>
            <p className="prose-lede mt-6 max-w-xl">
              {siteConfig.brand.name} is a premium studio for creators, coaches, and educators selling
              courses, digital products, memberships and services — without the noise.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={siteConfig.home.heroCta.href} className="btn btn-primary btn-lg">
                {siteConfig.home.heroCta.label} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href={siteConfig.home.heroCtaSecondary.href} className="btn btn-outline btn-lg">
                {siteConfig.home.heroCtaSecondary.label}
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 flex-wrap">
              <div className="flex items-center -space-x-2">
                {["/img/women-founders.png", "/img/women-collaborating.png", "/img/women-lounge.png", "/img/women-tech.png"].map((src, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 border-white overflow-hidden bg-canvas relative">
                    <Image src={src} alt="Student" fill className="object-cover" sizes="36px" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-[color:var(--warn)]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                  <span className="ml-1 text-[13px] font-medium text-[color:var(--ink)]">4.9 / 5</span>
                </div>
                <p className="text-[12.5px] muted mt-0.5">Trusted by 9,400+ creators across Africa</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-3xl overflow-hidden bg-canvas border border-line">
                <Image
                  src={siteConfig.creator.portrait}
                  alt={siteConfig.creator.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="absolute -bottom-6 -left-6 lg:-left-12 w-[280px] hidden sm:block">
                <div className="card p-4 bg-white/95 backdrop-blur-md">
                  <div className="text-[11px] muted tracking-wide uppercase mb-2">Flagship program</div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 relative rounded-lg overflow-hidden bg-canvas shrink-0">
                      <Image src={flagship.thumbnail} alt="" fill className="object-cover" sizes="48px" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[color:var(--ink)] leading-tight truncate">
                        {flagship.title}
                      </div>
                      <div className="text-[12px] muted mt-0.5">
                        {productTypeLabel(flagship.productType)} · {formatPrice(flagship.price)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 hidden md:block">
                <div className="card p-3 bg-white/95 backdrop-blur-md">
                  <div className="text-[11px] muted">Students shipped</div>
                  <div className="font-display text-2xl font-semibold tracking-tight">2,140+</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
