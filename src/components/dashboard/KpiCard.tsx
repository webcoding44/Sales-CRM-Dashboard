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
      <div className="flex items-start gap-3.5">
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 transition-transform duration-500 hover:-rotate-6",
            tone.bg,
            tone.text,
            tone.ring,
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="relative z-10 min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-slate-400">{kpi.label}</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-2">
            <CountUp
              value={kpi.value}
              prefix={kpi.prefix}
              suffix={kpi.suffix}
              decimals={kpi.decimals}
              className="text-[28px] leading-none font-semibold tracking-[-0.045em] text-white tabular-nums"
            />
            <Delta value={kpi.delta} />
          </p>
          <p className="mt-2.5 text-[10px] text-slate-500">{kpi.compareLabel}</p>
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
