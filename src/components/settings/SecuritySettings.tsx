"use client";

import { useState } from "react";
import { Laptop, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";

const SESSIONS = [
  { id: "s1", device: "MacBook Pro · Chrome", location: "San Francisco, US", current: true, icon: Laptop },
  { id: "s2", device: "iPhone 15 · Safari", location: "San Francisco, US", current: false, icon: Smartphone },
];

export function SecuritySettings() {
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-6">
        <div>
          <p className="text-[13px] font-medium text-white">Two-factor authentication</p>
          <p className="text-[12px] text-slate-500">Add an extra layer of security to your account.</p>
        </div>
        <Toggle label="Two-factor authentication" checked={twoFactor} onChange={setTwoFactor} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-[11px] font-medium text-slate-400">Current password</span>
          <input type="password" className="field" placeholder="••••••••" />
        </label>
        <label className="block space-y-1.5">
          <span className="text-[11px] font-medium text-slate-400">New password</span>
          <input type="password" className="field" placeholder="At least 8 characters" />
        </label>
      </div>
      <Button size="sm">Update password</Button>

      <div>
        <p className="mb-3 text-[13px] font-medium text-white">Active sessions</p>
        <ul className="space-y-2">
          {SESSIONS.map(({ id, device, location, current, icon: Icon }) => (
            <li key={id} className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-ink-900/50 p-3">
              <Icon className="h-5 w-5 text-slate-400" />
              <div className="flex-1">
                <p className="text-[12px] font-medium text-slate-100">{device}</p>
                <p className="text-[11px] text-slate-500">{location}</p>
              </div>
              {current ? (
                <span className="text-[11px] text-emerald-400">This device</span>
              ) : (
                <Button variant="danger" size="sm">
                  Sign out
                </Button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
