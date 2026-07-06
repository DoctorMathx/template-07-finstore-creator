"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function LeadCapture({
  eyebrow = "Free resource",
  title = "The 12-page launch checklist",
  description = "A calm, printable checklist for shipping your next launch without missing the important details.",
  cta = "Send me the guide",
  compact = false,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  cta?: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-line ${
        compact ? "p-6 md:p-8" : "p-8 md:p-12"
      } bg-paper`}
    >
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="relative grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h3 className="font-display text-2xl md:text-3xl lg:text-[36px] font-semibold tracking-tight mt-3 leading-tight">
            {title}
          </h3>
          <p className="prose-lede mt-4 max-w-md">{description}</p>
        </div>
        <div>
          {done ? (
            <div className="p-6 rounded-2xl bg-white border border-line flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[color:var(--success)] mt-0.5" />
              <div>
                <div className="font-medium text-[color:var(--ink)]">Check your inbox</div>
                <p className="text-[14px] muted mt-1">
                  We sent your download to {email}. If you don&apos;t see it in a minute, check spam.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setDone(true);
              }}
              className="p-4 rounded-2xl bg-white border border-line flex flex-col sm:flex-row gap-2"
            >
              <label className="sr-only" htmlFor="lead-email">Email</label>
              <input
                id="lead-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@work.com"
                className="input flex-1 border-transparent focus:border-[color:var(--ink)]"
              />
              <button type="submit" className="btn btn-primary">
                {cta} <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
          <p className="mt-3 text-[12px] muted">No spam. One thoughtful email each Sunday.</p>
        </div>
      </div>
    </div>
  );
}
