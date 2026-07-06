import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PlayCircle, Headphones, FileText } from "lucide-react";
import type { Post } from "@/lib/types";

export function BlogCard({ post, size = "md" }: { post: Post; size?: "sm" | "md" | "lg" }) {
  const Icon = post.kind === "video" ? PlayCircle : post.kind === "podcast" ? Headphones : FileText;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col gap-4"
    >
      <div className={`relative overflow-hidden rounded-2xl bg-canvas ${size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 chip bg-white/95 backdrop-blur-sm">
          <Icon className="w-3.5 h-3.5" />
          {post.category}
        </div>
      </div>
      <div>
        <div className="text-[12px] muted flex items-center gap-2">
          <span>{post.date}</span>
          <span className="w-1 h-1 rounded-full bg-[color:var(--slate)]" />
          <span>{post.readTime}</span>
        </div>
        <h3 className={`font-display font-semibold tracking-tight text-[color:var(--ink)] mt-2 leading-snug ${size === "lg" ? "text-2xl md:text-3xl" : "text-lg md:text-xl"}`}>
          {post.title}
        </h3>
        <p className="mt-2 text-[14px] text-[color:var(--charcoal)] line-clamp-2 leading-relaxed">
          {post.excerpt}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-[color:var(--ink)] group-hover:gap-2 transition-all">
          Read more <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
