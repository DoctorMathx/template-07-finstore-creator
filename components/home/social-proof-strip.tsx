import { pressLogos, proofStats } from "@/mock/testimonials";

export function SocialProofStrip() {
  return (
    <section className="py-14 bg-canvas border-y border-line">
      <div className="container-x">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="eyebrow mb-6">As mentioned in</p>
            <div className="flex items-center gap-x-8 gap-y-4 flex-wrap">
              {pressLogos.map((logo) => (
                <span key={logo} className="font-display text-[15px] font-medium tracking-tight muted grayscale">
                  {logo}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-6 border-l border-line pl-8">
            {proofStats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl md:text-3xl font-semibold tracking-tight tabular-nums">{s.value}</div>
                <div className="text-[12px] muted mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
