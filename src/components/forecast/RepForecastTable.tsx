"use client";

import { Avatar } from "@/components/ui/Avatar";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { FORECAST_BY_REP } from "@/data/analytics";
import { formatCurrency } from "@/lib/utils";

type Row = (typeof FORECAST_BY_REP)[number];

const COLUMNS: Column<Row>[] = [
  {
    key: "rep",
    header: "Sales Rep",
    render: (r) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={r.name} size="sm" />
        <span className="font-medium text-slate-100">{r.name}</span>
      </div>
    ),
  },
  { key: "commit", header: "Commit", align: "right", render: (r) => <span className="tabular-nums">{formatCurrency(r.commit)}</span> },
  { key: "best", header: "Best Case", align: "right", render: (r) => <span className="tabular-nums">{formatCurrency(r.bestCase)}</span> },
  { key: "quota", header: "Quota", align: "right", render: (r) => <span className="tabular-nums">{formatCurrency(r.quota)}</span> },
  {
    key: "attainment",
    header: "Attainment",
    render: (r) => {
      const pct = Math.round((r.commit / r.quota) * 100);
      return (
        <div className="flex w-36 items-center gap-2">
          <ProgressBar value={pct} tone={pct >= 75 ? "green" : pct >= 60 ? "amber" : "red"} className="flex-1" />
          <span className="w-8 text-right text-[11px] tabular-nums">{pct}%</span>
        </div>
      );
    },
  },
];

export function RepForecastTable() {
  return <DataTable rows={FORECAST_BY_REP} columns={COLUMNS} rowKey={(r) => r.id} />;
}
