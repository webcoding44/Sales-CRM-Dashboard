import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { Delta } from "@/components/ui/Delta";
import { Sparkline } from "@/components/charts/Sparkline";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { Kpi } from "@/types";

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const tone = TONES[kpi.tone];
  const Icon = kpi.icon;

  return (
    <Card className="surface-hover relative overflow-hidden" bodyClassName="relative">
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 transition-transform duration-500 hover:rotate-12",
            tone.bg,
            tone.text,
            tone.ring,
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="relative z-10 min-w-0">
          <p className="text-[12px] text-slate-300">{kpi.label}</p>
          <p className="mt-0.5 flex items-baseline gap-2">
            <CountUp
              value={kpi.value}
              prefix={kpi.prefix}
              suffix={kpi.suffix}
              decimals={kpi.decimals}
              className="text-[26px] leading-none font-bold tracking-tight text-white tabular-nums"
            />
            <Delta value={kpi.delta} />
          </p>
          <p className="mt-2 text-[11px] text-slate-500">{kpi.compareLabel}</p>
        </div>
      </div>
      <Sparkline
        series={kpi.series}
        color={tone.hex}
        className="pointer-events-none absolute right-[-1rem] bottom-[-1rem] h-14 w-[52%]"
      />
    </Card>
  );
}
