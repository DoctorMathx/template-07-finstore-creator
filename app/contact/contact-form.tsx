"use client";
import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState("general");

  if (sent) {
    return (
      <div className="p-8 md:p-10 rounded-3xl border border-line bg-canvas">
        <CheckCircle2 className="w-8 h-8 text-[color:var(--success)]" />
        <h3 className="font-display text-2xl font-semibold mt-4">Message received.</h3>
        <p className="prose-lede mt-3 max-w-md">
          Thanks — we&apos;ll reply within one business day, usually much sooner. Check your inbox
          (and spam, once).
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="p-6 md:p-8 rounded-3xl border border-line bg-white space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label" htmlFor="name">Name</label>
          <input id="name" required className="input mt-1.5" placeholder="Your name" />
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" required className="input mt-1.5" placeholder="you@work.com" />
        </div>
      </div>
      <div>
        <label className="label">What&apos;s this about?</label>
        <div className="mt-2 flex gap-2 flex-wrap">
          {[
            { id: "general", label: "General" },
            { id: "product", label: "Product question" },
            { id: "coaching", label: "Coaching / services" },
            { id: "business", label: "Business inquiry" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTopic(t.id)}
              className={`chip ${topic === t.id ? "chip-dark" : "hover:border-[color:var(--ink)]"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="label" htmlFor="message">Message</label>
        <textarea id="message" required rows={6} className="input mt-1.5 resize-y" placeholder="Tell us what you're working on and how we can help." />
      </div>
      <button className="btn btn-primary btn-lg w-full sm:w-auto">
        Send message <Send className="w-4 h-4" />
      </button>
      <p className="text-[12px] muted">By sending, you agree to be contacted about your inquiry. We never share your details.</p>
    </form>
  );
}
