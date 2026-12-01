"use client";

import { useMemo, useState } from "react";
import { Building2, DollarSign, HeartPulse, Users } from "lucide-react";
import { CompanyLogo } from "@/components/ui/CompanyLogo";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { FilterBar } from "@/components/ui/FilterBar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatTile } from "@/components/ui/StatTile";
import { ACCOUNTS } from "@/data/crm";
import { formatCurrency, formatNumber } from "@/lib/utils";
import type { Account } from "@/types";

const healthTone = (h: number) => (h >= 80 ? "green" : h >= 65 ? "amber" : "red");

const COLUMNS: Column<Account>[] = [
  {
    key: "name",
    header: "Account",
    render: (a) => (
      <div className="flex items-center gap-2.5">
        <CompanyLogo name={a.name} tone={a.tone} size="md" />
        <span className="font-medium text-slate-100">{a.name}</span>
      </div>
    ),
  },
  { key: "industry", header: "Industry", render: (a) => a.industry },
  { key: "revenue", header: "Annual Revenue", align: "right", render: (a) => <span className="tabular-nums">{formatCurrency(a.revenue, true)}</span> },
  { key: "employees", header: "Employees", align: "right", render: (a) => <span className="tabular-nums">{formatNumber(a.employees)}</span> },
  {
    key: "health",
    header: "Health",
    render: (a) => (
      <div className="flex w-32 items-center gap-2">
        <ProgressBar value={a.health} tone={healthTone(a.health)} className="flex-1" />
        <span className="w-6 text-right text-[11px] tabular-nums">{a.health}</span>
      </div>
    ),
  },
  { key: "deals", header: "Open Deals", align: "center", render: (a) => a.openDeals },
  { key: "owner", header: "Owner", render: (a) => a.owner },
];

export function AccountsView() {
  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ACCOUNTS.filter((a) => !q || `${a.name} ${a.industry}`.toLowerCase().includes(q));
  }, [search]);

  const avgHealth = Math.round(ACCOUNTS.reduce((s, a) => s + a.health, 0) / ACCOUNTS.length);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Total Accounts" value={String(ACCOUNTS.length)} icon={Building2} tone="teal" delta={6.2} />
        <StatTile label="Annual Revenue" value={formatCurrency(ACCOUNTS.reduce((s, a) => s + a.revenue, 0), true)} icon={DollarSign} tone="blue" delta={11.4} />
        <StatTile label="Avg. Health" value={`${avgHealth}`} icon={HeartPulse} tone="green" delta={2.1} />
        <StatTile label="Total Employees" value={formatNumber(ACCOUNTS.reduce((s, a) => s + a.employees, 0))} icon={Users} tone="purple" />
      </div>

      <FilterBar search={search} onSearch={setSearch} placeholder="Search accounts..." />
      <DataTable rows={rows} columns={COLUMNS} rowKey={(a) => a.id} emptyMessage="No accounts found." />
    </div>
  );
}
