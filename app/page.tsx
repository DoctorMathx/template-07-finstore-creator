import { siteConfig } from "@/lib/site-config";
import { HeroSection } from "@/components/home/hero-section";
import { SocialProofStrip } from "@/components/home/social-proof-strip";
import { FlagshipOffer } from "@/components/home/flagship-offer";
import { ProductTypeTabs } from "@/components/home/product-type-tabs";
import { FeaturedGrid } from "@/components/home/featured-grid";
import { CreatorBio } from "@/components/home/creator-bio";
import { Outcomes } from "@/components/home/outcomes";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { LeadMagnetSection } from "@/components/home/lead-magnet-section";
import { ContentSection } from "@/components/home/content-section";
import { FaqHome } from "@/components/home/faq-home";
import { FinalCta } from "@/components/home/final-cta";

// The homepage is data-driven — sellers reorder or toggle modules in `siteConfig.home.modules`
// to fit their creator mode (course-first, digital products, coaching, membership, etc.).
const MODULE_MAP = {
  hero: HeroSection,
  socialProof: SocialProofStrip,
  flagship: FlagshipOffer,
  productTypes: ProductTypeTabs,
  featuredGrid: FeaturedGrid,
  creatorBio: CreatorBio,
  outcomes: Outcomes,
  testimonials: TestimonialsSection,
  leadMagnet: LeadMagnetSection,
  content: ContentSection,
  faq: FaqHome,
  finalCta: FinalCta,
} as const;

export default function HomePage() {
  return (
    <>
      {siteConfig.home.modules.map((key) => {
        const C = MODULE_MAP[key];
        return C ? <C key={key} /> : null;
      })}
    </>
  );
}
