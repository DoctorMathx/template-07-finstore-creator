"use client";
import { useState } from "react";
import { ChevronDown, PlayCircle } from "lucide-react";

type Module = { title: string; lessons: string[]; duration?: string };

export function CourseCurriculum({ modules }: { modules: Module[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-y border-line divide-y divide-[color:var(--line)]">
      {modules.map((m, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between py-5 gap-5"
            >
              <div className="flex items-center gap-4 text-left min-w-0">
                <span className="w-9 h-9 rounded-full bg-paper flex items-center justify-center text-[13px] font-semibold tabular-nums shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg md:text-xl font-medium tracking-tight truncate">
                  {m.title}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline text-[12px] muted">{m.lessons.length} lessons · {m.duration}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </div>
            </button>
            {isOpen && (
              <ul className="pb-6 pl-14 pr-4 space-y-2 fade-up">
                {m.lessons.map((l) => (
                  <li key={l} className="flex items-center gap-3 text-[14.5px] text-[color:var(--charcoal)]">
                    <PlayCircle className="w-4 h-4 muted" />
                    {l}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
