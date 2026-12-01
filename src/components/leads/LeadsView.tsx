"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, DollarSign, Percent, Target } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { FilterBar } from "@/components/ui/FilterBar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatTile } from "@/components/ui/StatTile";
import { LEADS, LEAD_STATUSES, LEAD_STATUS_TONE } from "@/data/crm";
import { formatCurrency } from "@/lib/utils";
import type { Lead } from "@/types";

const FILTERS = ["All", ...LEAD_STATUSES];

const COLUMNS: Column<Lead>[] = [
  {
    key: "lead",
    header: "Lead",
    render: (lead) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={lead.name} size="sm" />
        <div>
          <p className="font-medium text-slate-100">{lead.name}</p>
          <p className="text-[11px] text-slate-500">{lead.email}</p>
        </div>
      </div>
    ),
  },
  { key: "company", header: "Company", render: (lead) => lead.company },
  { key: "source", header: "Source", render: (lead) => lead.source },
  {
    key: "status",
    header: "Status",
    render: (lead) => <Badge tone={LEAD_STATUS_TONE[lead.status]}>{lead.status}</Badge>,
  },
  {
    key: "score",
    header: "Score",
    render: (lead) => (
      <div className="flex w-28 items-center gap-2">
        <ProgressBar
          value={lead.score}
          tone={lead.score > 75 ? "green" : lead.score > 50 ? "amber" : "red"}
          className="flex-1"
        />
        <span className="w-6 text-right text-[11px] tabular-nums">{lead.score}</span>
      </div>
    ),
  },
  {
    key: "value",
    header: "Value",
    align: "right",
    render: (lead) => <span className="font-medium text-white tabular-nums">{formatCurrency(lead.value)}</span>,
  },
  { key: "owner", header: "Owner", render: (lead) => lead.owner },
  { key: "created", header: "Created", align: "right", render: (lead) => <span className="text-slate-500">{lead.created}</span> },
];

export function LeadsView() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LEADS.filter(
      (lead) =>
        (status === "All" || lead.status === status) &&
        (!q || `${lead.name} ${lead.company} ${lead.email}`.toLowerCase().includes(q)),
    );
  }, [search, status]);

  const qualified = LEADS.filter((l) => l.status === "Qualified" || l.status === "Converted").length;
  const converted = LEADS.filter((l) => l.status === "Converted").length;
  const totalValue = LEADS.reduce((sum, l) => sum + l.value, 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Total Leads" value={String(LEADS.length)} icon={Target} tone="teal" delta={12.4} />
        <StatTile label="Qualified" value={String(qualified)} icon={CheckCircle2} tone="amber" delta={15.2} />
        <StatTile label="Conversion Rate" value={`${Math.round((converted / LEADS.length) * 100)}%`} icon={Percent} tone="purple" delta={4.8} />
        <StatTile label="Potential Value" value={formatCurrency(totalValue, true)} icon={DollarSign} tone="blue" delta={9.3} />
      </div>

      <FilterBar
        search={search}
        onSearch={setSearch}
        placeholder="Search leads..."
        options={FILTERS}
        active={status}
        onActive={setStatus}
      />

      <DataTable rows={rows} columns={COLUMNS} rowKey={(lead) => lead.id} emptyMessage="No leads match your filters." />
    </div>
  );
}
