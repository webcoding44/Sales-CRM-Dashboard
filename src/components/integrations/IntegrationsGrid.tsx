"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FilterBar } from "@/components/ui/FilterBar";
import { INTEGRATIONS, INTEGRATION_CATEGORIES } from "@/data/crm";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";

export function IntegrationsGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [connected, setConnected] = useState<Record<string, boolean>>(
    Object.fromEntries(INTEGRATIONS.map((i) => [i.id, i.connected])),
  );

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INTEGRATIONS.filter(
      (i) => (category === "All" || i.category === category) && (!q || `${i.name} ${i.description}`.toLowerCase().includes(q)),
    );
  }, [search, category]);

  const toggle = (id: string) => setConnected((cur) => ({ ...cur, [id]: !cur[id] }));
  const total = Object.values(connected).filter(Boolean).length;

  return (
    <div className="space-y-4">
      <FilterBar
        search={search}
        onSearch={setSearch}
        placeholder="Search integrations..."
        options={INTEGRATION_CATEGORIES}
        active={category}
        onActive={setCategory}
        right={<span className="text-[12px] text-slate-400">{total} connected</span>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((integration) => {
          const t = TONES[integration.tone];
          const Icon = integration.icon;
          const isOn = connected[integration.id];
          return (
            <article key={integration.id} data-animate className="surface surface-hover flex flex-col p-5">
              <div className="flex items-start justify-between">
                <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl ring-1", t.bg, t.text, t.ring)}>
                  <Icon className="h-5 w-5" />
                </span>
                {isOn ? <Badge tone="green">Connected</Badge> : <Badge tone="blue" dot={false}>{integration.category}</Badge>}
              </div>
              <h3 className="mt-4 text-[15px] font-semibold text-white">{integration.name}</h3>
              <p className="mt-1 flex-1 text-[12px] leading-snug text-slate-400">{integration.description}</p>
              <Button
                variant={isOn ? "danger" : "primary"}
                size="sm"
                onClick={() => toggle(integration.id)}
                className="mt-5 w-full"
              >
                {isOn ? "Disconnect" : "Connect"}
              </Button>
            </article>
          );
        })}
        {items.length === 0 && <p className="col-span-full py-16 text-center text-sm text-slate-500">No integrations found.</p>}
      </div>
    </div>
  );
}
