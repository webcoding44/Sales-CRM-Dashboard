import { AreaChart } from "@/components/charts/AreaChart";
import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { Delta } from "@/components/ui/Delta";
import { FORECAST_FULL } from "@/data/analytics";

export function ForecastChartCard() {
  return (
    <Card title="Closed Won vs Forecast" headerRight={<span className="text-[11px] text-slate-500">May – Oct 2025</span>}>
      <div className="flex items-end gap-3">
        <CountUp value={3.72} prefix="$" suffix="M" decimals={2} className="text-4xl font-bold tracking-tight text-white tabular-nums" />
        <span className="pb-1.5">
          <Delta value={14.3} /> <span className="text-[11px] text-slate-500">vs last month</span>
        </span>
      </div>
      <AreaChart data={FORECAST_FULL} width={640} height={290} className="mt-3 w-full" />
      <div className="mt-2 flex items-center justify-center gap-6 text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-5 rounded bg-brand-400" /> Closed Won
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-5 border-t-2 border-dashed border-brand-300/70" /> Forecast
        </span>
      </div>
    </Card>
  );
}
