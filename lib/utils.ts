import { siteConfig } from "./site-config";

export function formatPrice(value: number, currency = siteConfig.commerce.currency) {
  return `${currency}${value.toLocaleString("en-NG")}`;
}

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function productTypeLabel(t: string) {
  const map: Record<string, string> = {
    ebook: "Ebook",
    pdf: "PDF Guide",
    template: "Template",
    notion: "Notion Template",
    spreadsheet: "Spreadsheet",
    "design-asset": "Design Asset",
    download: "Digital Download",
    "video-course": "Video Course",
    "audio-course": "Audio Course",
    webinar: "Webinar",
    cohort: "Live Cohort",
    membership: "Membership",
    coaching: "Coaching",
    consultation: "Consultation",
    bundle: "Bundle",
    service: "Service",
    event: "Event",
  };
  return map[t] ?? t;
}
