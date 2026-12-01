"use client";

import { useState } from "react";
import { Toggle } from "@/components/ui/Toggle";

const OPTIONS = [
  { id: "deal-won", label: "Deal won", description: "Get notified when a deal moves to Closed Won." },
  { id: "reminders", label: "Follow-up reminders", description: "Daily digest of overdue and upcoming follow-ups." },
  { id: "mentions", label: "Mentions & comments", description: "When a teammate mentions you on a record." },
  { id: "weekly", label: "Weekly performance report", description: "Summary of pipeline and quota attainment every Monday." },
  { id: "product", label: "Product updates", description: "News about new SalesFlow features." },
];

export function NotificationSettings() {
  const [state, setState] = useState<Record<string, boolean>>({
    "deal-won": true,
    reminders: true,
    mentions: true,
    weekly: false,
    product: false,
  });

  return (
    <ul className="divide-y divide-white/[0.06]">
      {OPTIONS.map((option) => (
        <li key={option.id} className="flex items-center justify-between gap-6 py-4 first:pt-0 last:pb-0">
          <div>
            <p className="text-[13px] font-medium text-white">{option.label}</p>
            <p className="text-[12px] text-slate-500">{option.description}</p>
          </div>
          <Toggle
            label={option.label}
            checked={state[option.id]}
            onChange={(checked) => setState((cur) => ({ ...cur, [option.id]: checked }))}
          />
        </li>
      ))}
    </ul>
  );
}
