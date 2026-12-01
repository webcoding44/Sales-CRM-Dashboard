import type { ReactNode } from "react";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { Tone } from "@/types";

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
  dot?: boolean;
}

export function Badge({ tone = "teal", children, className, dot = true }: BadgeProps) {
  const t = TONES[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
        t.bg,
        t.text,
        className,
      )}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", t.solid)} />}
      {children}
    </span>
  );
}
