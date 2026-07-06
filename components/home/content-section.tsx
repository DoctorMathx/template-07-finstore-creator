import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { BlogCard } from "@/components/ui/blog-card";
import { posts } from "@/mock/posts";
import { ArrowRight } from "lucide-react";

export function ContentSection() {
  const [featured, ...rest] = posts;
  return (
    <Section pad="lg">
      <SectionHeader
        eyebrow="From the journal"
        title="Ideas, playbooks, and long-form thinking."
        lede="Weekly pieces on running a calm creator business — plus podcast conversations and short videos."
        action={
          <Link href="/blog" className="btn btn-outline btn-sm">
            All posts <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <BlogCard post={featured} size="lg" />
        </div>
        <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-8">
          {rest.slice(0, 3).map((p) => (
            <BlogCard key={p.slug} post={p} size="sm" />
          ))}
        </div>
      </div>
    </Section>
  );
}
