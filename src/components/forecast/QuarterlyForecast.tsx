import { BarChart } from "@/components/charts/BarChart";
import { Card } from "@/components/ui/Card";
import { QUARTERLY_FORECAST } from "@/data/analytics";

export function QuarterlyForecast() {
  return (
    <Card title="Quarterly Outlook" headerRight={<span className="text-[11px] text-slate-500">in $K</span>}>
      <BarChart
        data={QUARTERLY_FORECAST}
        max={1800}
        height={220}
        primaryLabel="Forecast"
        secondaryLabel="Quota"
        valuePrefix="$"
        valueSuffix="K"
      />
    </Card>
  );
}
