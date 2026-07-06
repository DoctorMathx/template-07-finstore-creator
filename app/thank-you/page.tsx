import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { ProductCard } from "@/components/ui/product-card";
import { flagshipProduct, products } from "@/mock/products";
import { CheckCircle2, Mail, Download, Users, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "You're in",
  description: "Payment received. Here's how to access your product and what happens next.",
};

export default function ThankYouPage() {
  const p = flagshipProduct();
  const more = products.filter((x) => x.id !== p.id).slice(0, 3);
  return (
    <>
      <section className="bg-canvas border-b border-line">
        <div className="container-x py-16 md:py-24 max-w-3xl">
          <div className="inline-flex items-center gap-2 chip bg-[color:var(--success)]/10 text-[color:var(--success)] border-transparent">
            <CheckCircle2 className="w-4 h-4" /> Payment confirmed
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.03] mt-6">
            You&apos;re in. Welcome to the studio.
          </h1>
          <p className="prose-lede mt-5 max-w-xl">
            Your order is confirmed and your access is ready. Everything you need is below — and a
            copy is on its way to your inbox.
          </p>
        </div>
      </section>

      <Section pad="md">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <div className="card p-6 md:p-8">
              <div className="flex items-start gap-5">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-canvas border border-line shrink-0">
                  <Image src={p.thumbnail} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] muted">Access · Ready</div>
                  <div className="font-display text-xl md:text-2xl font-semibold mt-1 leading-tight">{p.title}</div>
                  <p className="text-[14px] text-[color:var(--charcoal)] mt-2 leading-relaxed">{p.shortDescription}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href={`/courses/${p.slug}`} className="btn btn-primary">
                      Open the course <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link href="#" className="btn btn-outline"><Download className="w-4 h-4" /> Download workbook</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <Step icon={Mail} title="Check your inbox" body="A receipt and access link were emailed to you. If you don't see it in 2 minutes, check spam." />
              <Step icon={Users} title="Join the community" body="Members-only community access is ready. Introduce yourself in #new-here." href="#" cta="Open community" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 md:p-8 rounded-3xl border border-line bg-canvas">
              <div className="eyebrow mb-3">Order summary</div>
              <div className="text-[13px] muted">Order · <span className="text-[color:var(--ink)] font-medium">#FS-{Math.floor(Math.random() * 900000 + 100000)}</span></div>
              <div className="mt-4 pt-4 border-t border-line space-y-2 text-[14px]">
                <Row label="Product" value={p.title} />
                <Row label="Access" value={p.accessType === "lifetime" ? "Lifetime" : p.accessType ?? "Standard"} />
                <Row label="Method" value="Card · **** 4242" />
                <Row label="Total" value="Paid in full" bold />
              </div>
              <div className="mt-5 text-[12.5px] muted">Need help? Reply to your receipt, or email {siteConfig.brand.email}.</div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="canvas" pad="md">
        <div className="mb-10">
          <div className="eyebrow">Keep going</div>
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mt-3">More from the studio you might like.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {more.map((m) => (
            <ProductCard key={m.id} product={m} />
          ))}
        </div>
      </Section>
    </>
  );
}

function Step({ icon: Icon, title, body, href, cta }: { icon: React.ComponentType<{ className?: string }>; title: string; body: string; href?: string; cta?: string }) {
  return (
    <div className="card p-6">
      <div className="w-10 h-10 rounded-xl bg-paper flex items-center justify-center">
        <Icon className="w-4 h-4 text-[color:var(--ink)]" />
      </div>
      <div className="font-display text-lg font-semibold mt-4">{title}</div>
      <p className="text-[14px] text-[color:var(--charcoal)] leading-relaxed mt-1">{body}</p>
      {href && cta && <Link href={href} className="btn btn-outline btn-sm mt-4">{cta}</Link>}
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="muted">{label}</span>
      <span className={`text-right ${bold ? "font-medium" : ""}`}>{value}</span>
    </div>
  );
}
