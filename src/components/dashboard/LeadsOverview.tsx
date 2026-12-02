import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { Delta } from "@/components/ui/Delta";
import { DonutChart } from "@/components/charts/DonutChart";
import { LEAD_FUNNEL, LEAD_TILE_LABELS } from "@/data/dashboard";
import { TONES } from "@/lib/tones";

export function LeadsOverview() {
  const tiles = LEAD_FUNNEL.filter((stage) => stage.id in LEAD_TILE_LABELS);
  const segments = LEAD_FUNNEL.map((stage) => ({
    label: stage.label,
    value: stage.count,
    color: TONES[stage.tone].hex,
  }));

  return (
    <Card title="Leads Overview">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
        <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4">
          {tiles.map((stage) => (
            <div
              key={stage.id}
              className="rounded-xl border border-white/[0.06] bg-ink-900/60 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/30"
            >
              <p className="text-[10px] text-slate-400">{LEAD_TILE_LABELS[stage.id]}</p>
              <CountUp value={stage.count} className="mt-1 block text-[22px] leading-none font-bold text-white tabular-nums" />
              <Delta value={stage.delta} className="mt-2" />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <DonutChart segments={segments} size={100} thickness={17} />
          <ul className="space-y-1.5 text-[11px]">
            {LEAD_FUNNEL.map((stage) => (
              <li key={stage.id} className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${TONES[stage.tone].solid}`} />
                <span className="w-[62px] text-slate-300">{stage.label}</span>
                <span className="text-slate-500 tabular-nums">
                  {stage.percent}% ({stage.count})
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
