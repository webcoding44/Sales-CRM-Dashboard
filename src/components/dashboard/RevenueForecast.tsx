import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { Delta } from "@/components/ui/Delta";
import { AreaChart } from "@/components/charts/AreaChart";
import { FORECAST, FORECAST_SUMMARY } from "@/data/dashboard";

export function RevenueForecast() {
  return (
    <Card title="Revenue Forecast" action={{ label: "View details", href: "/forecast" }} className="h-full">
      <p className="text-[10px] text-slate-500">Forecasted Revenue</p>
      <CountUp
        value={FORECAST_SUMMARY.total}
        prefix="$"
        suffix="M"
        decimals={2}
        className="text-2xl font-bold tracking-tight text-white tabular-nums"
      />
      <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-slate-500">
        <Delta value={FORECAST_SUMMARY.delta} /> vs last month
      </p>
      <AreaChart data={FORECAST} height={118} className="mt-2 w-full" />
      <div className="mt-1 flex items-center justify-center gap-5 text-[10px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded bg-brand-400" /> Closed Won
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 border-t-2 border-dashed border-brand-300/70" /> Forecast
        </span>
      </div>
    </Card>
  );
}
