import type { LucideIcon } from "lucide-react";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { Tone } from "@/types";
import { Delta } from "./Delta";

interface StatTileProps {
  label: string;
  value: string;
  tone?: Tone;
  icon: LucideIcon;
  delta?: number;
}

/** Compact KPI used in the stat strips on list pages. */
export function StatTile({ label, value, tone = "teal", icon: Icon, delta }: StatTileProps) {
  const t = TONES[tone];
  return (
    <div data-animate className="surface surface-hover flex items-center gap-3 p-4">
      <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", t.bg, t.text)}>
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] text-slate-400">{label}</p>
        <p className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-white tabular-nums">{value}</span>
          {delta !== undefined && <Delta value={delta} />}
        </p>
      </div>
    </div>
  );
}
