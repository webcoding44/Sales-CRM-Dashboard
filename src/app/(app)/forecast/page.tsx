import { ForecastChartCard } from "@/components/forecast/ForecastChartCard";
import { QuarterlyForecast } from "@/components/forecast/QuarterlyForecast";
import { RepForecastTable } from "@/components/forecast/RepForecastTable";
import { ScenarioCards } from "@/components/forecast/ScenarioCards";

export default function ForecastPage() {
  return (
    <div className="space-y-4">
      <ScenarioCards />
      <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <ForecastChartCard />
        <QuarterlyForecast />
      </div>
      <RepForecastTable />
    </div>
  );
}
