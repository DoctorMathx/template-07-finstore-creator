import Link from "next/link";
import { cn } from "@/lib/utils";

export function CollectionChip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "chip transition-colors",
        active ? "chip-dark" : "hover:border-[color:var(--ink)] hover:text-[color:var(--ink)]"
      )}
    >
      {label}
    </Link>
  );
}
