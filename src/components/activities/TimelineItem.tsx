import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { ActivityItem } from "@/types";

interface TimelineItemProps {
  item: ActivityItem;
  isLast: boolean;
}

/** Single row of a vertical activity timeline with a connecting line. */
export function TimelineItem({ item, isLast }: TimelineItemProps) {
  const t = TONES[item.tone];
  const Icon = item.icon;

  return (
    <li className="group relative flex gap-3 pb-4 last:pb-0">
      {!isLast && <span className="absolute top-8 bottom-0 left-[13px] w-px bg-gradient-to-b from-white/15 to-white/[0.03]" />}
      <span
        className={cn(
          "relative z-10 mt-0.5 flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full ring-4 ring-ink-850 transition-transform duration-300 group-hover:scale-110",
          t.solid,
        )}
      >
        <Icon className="h-3.5 w-3.5 text-ink-950" strokeWidth={2.5} />
      </span>
      <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[12px] font-semibold text-white">{item.title}</p>
          <p className="mt-0.5 whitespace-pre-line text-[11px] leading-snug text-slate-400">{item.description}</p>
        </div>
        <span className="shrink-0 text-[10px] text-slate-500">{item.time}</span>
      </div>
    </li>
  );
}
