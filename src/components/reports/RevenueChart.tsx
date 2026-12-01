import { BarChart } from "@/components/charts/BarChart";
import { Card } from "@/components/ui/Card";
import { MONTHLY_REVENUE } from "@/data/analytics";

export function RevenueChart() {
  return (
    <Card title="Revenue vs Target" headerRight={<span className="text-[11px] text-slate-500">2025 · in $K</span>}>
      <BarChart
        data={MONTHLY_REVENUE}
        max={500}
        height={230}
        primaryLabel="Revenue"
        secondaryLabel="Target"
        valuePrefix="$"
        valueSuffix="K"
      />
    </Card>
  );
}
