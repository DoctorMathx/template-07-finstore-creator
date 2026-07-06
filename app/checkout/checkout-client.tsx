"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { flagshipProduct, products } from "@/mock/products";
import { formatPrice, productTypeLabel } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { ArrowLeft, ShieldCheck, Zap, Tag, Check } from "lucide-react";

export function CheckoutClient() {
  const router = useRouter();
  const flagship = flagshipProduct();
  const upsell = products.find((p) => p.id === "p-launch-templates")!;

  const [addUpsell, setAddUpsell] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = useMemo(() => flagship.price + (addUpsell ? upsell.price : 0), [addUpsell, flagship.price, upsell.price]);
  const discount = applied === "STUDIO10" ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => router.push("/thank-you"), 700);
  };

  return (
    <div className="bg-canvas min-h-screen">
      <div className="container-x py-10 md:py-14">
        <Link href="/products" className="inline-flex items-center gap-2 text-[13.5px] muted hover:text-[color:var(--ink)]">
          <ArrowLeft className="w-4 h-4" /> Continue browsing
        </Link>

        <div className="mt-8 grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Form */}
          <form onSubmit={submit} className="lg:col-span-7 space-y-6">
            <div className="p-6 md:p-8 rounded-3xl border border-line bg-white">
              <h1 className="font-display text-2xl md:text-[28px] font-semibold tracking-tight">Your details</h1>
              <p className="text-[14px] muted mt-1">We&apos;ll email your access link to this address.</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <Field label="Full name" id="name" required placeholder="Ada Nwosu" />
                <Field label="Email" id="email" type="email" required placeholder="you@work.com" />
                <Field label="Phone (optional)" id="phone" placeholder="+234 …" />
                <div>
                  <label className="label" htmlFor="country">Country</label>
                  <select id="country" className="input mt-1.5">
                    {["Nigeria", "Ghana", "Kenya", "South Africa", "United Kingdom", "United States", "Other"].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 rounded-3xl border border-line bg-white">
              <h2 className="font-display text-xl font-semibold tracking-tight">Payment</h2>
              <p className="text-[14px] muted mt-1">Secure checkout powered by FinStore.</p>

              <div className="mt-5 grid sm:grid-cols-3 gap-2">
                {["Card", "Bank transfer", "USSD"].map((m, i) => (
                  <label key={m} className={`flex items-center gap-2 px-4 py-3 rounded-xl border cursor-pointer transition-colors ${i === 0 ? "border-[color:var(--ink)] bg-paper" : "border-line hover:border-[color:var(--ink)]"}`}>
                    <input type="radio" name="method" defaultChecked={i === 0} className="accent-black" />
                    <span className="text-[14px] font-medium">{m}</span>
                  </label>
                ))}
              </div>

              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <Field label="Card number" id="card" placeholder="4242 4242 4242 4242" />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiry" id="exp" placeholder="MM / YY" />
                  <Field label="CVC" id="cvc" placeholder="123" />
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 rounded-3xl border border-line bg-white">
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[color:var(--success)] mt-1" />
                <label htmlFor="agree" className="text-[13.5px] muted leading-relaxed">
                  <input id="agree" type="checkbox" required defaultChecked className="accent-black mr-2" />
                  I agree to the <Link href="/faq#refunds" className="underline underline-offset-4 text-[color:var(--ink)]">refund policy</Link> and understand that access is granted immediately after purchase.
                </label>
              </div>
              <button disabled={submitting} className="btn btn-primary btn-lg w-full mt-6">
                {submitting ? "Processing…" : `Pay ${formatPrice(total)} securely`}
              </button>
              <div className="mt-4 grid sm:grid-cols-3 gap-3">
                {siteConfig.commerce.checkoutTrust.map((t) => (
                  <div key={t} className="flex items-start gap-2 text-[12.5px] muted">
                    <ShieldCheck className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </form>

          {/* Summary */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="p-6 md:p-8 rounded-3xl border border-line bg-white">
                <h2 className="font-display text-lg font-semibold">Order summary</h2>
                <div className="mt-5 space-y-5">
                  <OrderRow product={flagship} />
                  {addUpsell && <OrderRow product={upsell} />}
                </div>

                <label className="mt-6 flex items-start gap-3 p-4 rounded-2xl border border-dashed border-line cursor-pointer hover:border-[color:var(--ink)] transition-colors">
                  <input type="checkbox" checked={addUpsell} onChange={(e) => setAddUpsell(e.target.checked)} className="mt-1 accent-black" />
                  <div className="flex-1">
                    <div className="text-[13px] font-medium text-[color:var(--ink)]">Add {upsell.title}</div>
                    <div className="text-[12.5px] muted mt-0.5">Bundle discount available at checkout · +{formatPrice(upsell.price)}</div>
                  </div>
                </label>

                <div className="mt-5 pt-5 border-t border-line space-y-2 text-[14px]">
                  <Row label="Subtotal" value={formatPrice(subtotal)} />
                  {discount > 0 && <Row label="Discount (STUDIO10)" value={`− ${formatPrice(discount)}`} accent />}
                  <Row label="Total" value={formatPrice(total)} bold />
                </div>

                <div className="mt-5 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="input py-2 pl-8 text-[13px]" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setApplied(coupon.trim().toUpperCase() || null)}
                    className="btn btn-outline btn-sm"
                  >
                    Apply
                  </button>
                </div>
                {applied && applied !== "STUDIO10" && (
                  <p className="mt-2 text-[12.5px] muted">Try <span className="font-medium text-[color:var(--ink)]">STUDIO10</span> for a 10% preview discount.</p>
                )}
              </div>

              <div className="p-5 rounded-3xl bg-white border border-line flex items-start gap-3">
                <Zap className="w-4 h-4 text-[color:var(--ink)] mt-1" />
                <div>
                  <div className="text-[14px] font-medium">Instant access</div>
                  <div className="text-[12.5px] muted mt-0.5">Your product opens in your inbox within a minute of paying.</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Field({ label, id, type = "text", placeholder, required }: { label: string; id: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input id={id} type={type} required={required} placeholder={placeholder} className="input mt-1.5" />
    </div>
  );
}

function Row({ label, value, bold, accent }: { label: string; value: string; bold?: boolean; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={bold ? "font-medium" : "muted"}>{label}</span>
      <span className={`${bold ? "font-display text-lg font-semibold" : ""} tabular-nums ${accent ? "text-[color:var(--success)]" : ""}`}>{value}</span>
    </div>
  );
}

function OrderRow({ product }: { product: ReturnType<typeof flagshipProduct> }) {
  return (
    <div className="flex items-start gap-4">
      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-canvas border border-line shrink-0">
        <Image src={product.thumbnail} alt="" fill sizes="64px" className="object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[14px] font-medium text-[color:var(--ink)] leading-snug">{product.title}</div>
        <div className="text-[12px] muted mt-0.5">{productTypeLabel(product.productType)}{product.duration ? ` · ${product.duration}` : ""}</div>
      </div>
      <div className="text-[14px] font-medium tabular-nums shrink-0">{formatPrice(product.price)}</div>
    </div>
  );
}
