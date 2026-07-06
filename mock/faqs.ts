import type { Faq } from "@/lib/types";

export const faqs: Faq[] = [
  {
    id: "f1",
    topic: "access",
    question: "How do I access my product after buying?",
    answer:
      "You'll receive an email with your access link within a minute of checkout. Courses, downloads and templates open instantly. Live cohorts and coaching include a scheduling link inside the email.",
  },
  {
    id: "f2",
    topic: "payment",
    question: "Which payment methods do you accept?",
    answer:
      "We accept cards, bank transfer, and USSD through FinStore. Payments are secure, and receipts are emailed automatically.",
  },
  {
    id: "f3",
    topic: "refunds",
    question: "What is your refund policy?",
    answer:
      "Self-paced courses and downloads come with a 7-day refund window if you haven't consumed more than 25% of the material. Live cohorts and 1:1 sessions are non-refundable but transferable.",
  },
  {
    id: "f4",
    topic: "schedule",
    question: "When do live sessions and cohorts run?",
    answer:
      "Cohorts run twice a year. Membership workshops happen every two weeks. Coaching sessions are booked at a time that fits your calendar, weekday evenings included.",
  },
  {
    id: "f5",
    topic: "download",
    question: "Can I download templates and reuse them for clients?",
    answer:
      "Yes. All templates and downloads are yours for personal and client work. You can't repackage or resell them as your own product.",
  },
  {
    id: "f6",
    topic: "membership",
    question: "How does the membership billing work?",
    answer:
      "You're billed monthly through FinStore. You can pause or cancel any time from your account, and you keep access until the end of the paid period.",
  },
  {
    id: "f7",
    topic: "support",
    question: "How do I get help if something goes wrong?",
    answer:
      "Reply to any studio email or use the contact page. We respond within one business day, usually much faster.",
  },
  {
    id: "f8",
    topic: "who",
    question: "Who is this studio really for?",
    answer:
      "Creators, educators, coaches, consultants, and independent professionals who want to build a premium, quiet business — not chase every trend.",
  },
];

export const faqsByTopic = (topic: string) => faqs.filter((f) => f.topic === topic);
