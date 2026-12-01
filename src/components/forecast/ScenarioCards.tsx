import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { FORECAST_SCENARIOS } from "@/data/analytics";
import { TONES } from "@/lib/tones";

export function ScenarioCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {FORECAST_SCENARIOS.map((scenario) => (
        <Card key={scenario.id} className="surface-hover">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium text-slate-300">{scenario.label}</p>
            <span className={`h-2 w-2 rounded-full ${TONES[scenario.tone].solid}`} />
          </div>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white">{scenario.amount}</p>
          <p className="mt-1 text-[11px] text-slate-500">{scenario.description}</p>
          <div className="mt-4 flex items-center gap-3">
            <ProgressBar value={scenario.percent} tone={scenario.tone} className="flex-1" />
            <span className="text-[11px] text-slate-400 tabular-nums">{scenario.percent}%</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
