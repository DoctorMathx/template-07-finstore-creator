import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { footerLinks } from "@/mock/navigation";
function SocialSvg({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d={path} />
    </svg>
  );
}
const Instagram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);
const Twitter = () => <SocialSvg path="M4 4l7.5 10L4.6 20H8l5-5.6L17 20h3l-7.8-10.4L19.7 4H16l-4.6 5.2L8 4z" />;
const Youtube = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2.5" y="6" width="19" height="12" rx="3" />
    <path d="M10.5 9.75v4.5l4-2.25z" fill="currentColor" stroke="none" />
  </svg>
);
const Linkedin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4M12 13v4" />
  </svg>
);

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-canvas">
      <div className="container-x py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2 md:col-span-2 pr-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[color:var(--ink)] flex items-center justify-center text-white text-[13px] font-bold font-display">
                {siteConfig.brand.name.charAt(0)}
              </div>
              <span className="font-display font-semibold text-[17px] tracking-tight">{siteConfig.brand.name}</span>
            </div>
            <p className="mt-4 text-[14px] text-[color:var(--charcoal)] leading-relaxed max-w-sm">
              {siteConfig.brand.tagline} A creator studio building calm, useful products for
              ambitious African creators.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <SocialIcon href={siteConfig.brand.social.instagram} label="Instagram"><Instagram /></SocialIcon>
              <SocialIcon href={siteConfig.brand.social.twitter} label="Twitter"><Twitter /></SocialIcon>
              <SocialIcon href={siteConfig.brand.social.youtube} label="YouTube"><Youtube /></SocialIcon>
              <SocialIcon href={siteConfig.brand.social.linkedin} label="LinkedIn"><Linkedin /></SocialIcon>
            </div>
          </div>

          <FooterCol title="Shop" items={footerLinks.shop} />
          <FooterCol title="Studio" items={footerLinks.studio} />
          <FooterCol title="Help" items={footerLinks.help} />

          <div>
            <h4 className="eyebrow mb-4">Newsletter</h4>
            <p className="text-[13px] text-[color:var(--charcoal)] leading-relaxed">
              One thoughtful email every Sunday. No hype.
            </p>
            <form className="mt-3 flex gap-2">
              <input type="email" required placeholder="you@work.com" className="input text-[13px] py-2" />
              <button className="btn btn-primary btn-sm">Join</button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-line flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-[12px] muted">
            © {new Date().getFullYear()} {siteConfig.brand.name}. Built on FinStore.
          </p>
          <div className="flex items-center gap-5 text-[12px] muted">
            <Link href="/faq" className="hover:text-[color:var(--ink)]">FAQ</Link>
            <Link href="/contact" className="hover:text-[color:var(--ink)]">Contact</Link>
            <span>{siteConfig.brand.city}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="eyebrow mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <Link href={i.href} className="text-[14px] text-[color:var(--charcoal)] hover:text-[color:var(--ink)] transition-colors">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-[color:var(--charcoal)] hover:text-[color:var(--ink)] hover:border-[color:var(--ink)] transition-colors"
    >
      {children}
    </a>
  );
}
