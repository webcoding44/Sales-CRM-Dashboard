"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { USER } from "@/data/navigation";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-[11px] font-medium text-slate-400">{label}</span>
      {children}
    </label>
  );
}

export function ProfileForm() {
  const [saved, setSaved] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar name={USER.name} size="lg" />
        <div>
          <p className="text-[14px] font-semibold text-white">{USER.name}</p>
          <p className="text-[12px] text-slate-400">{USER.role}</p>
        </div>
        <Button variant="ghost" size="sm" className="ml-auto">
          Change photo
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name">
          <input className="field" defaultValue="Alex" />
        </Field>
        <Field label="Last name">
          <input className="field" defaultValue="Morgan" />
        </Field>
        <Field label="Email">
          <input type="email" className="field" defaultValue="alex.morgan@salesflow.io" />
        </Field>
        <Field label="Phone">
          <input className="field" defaultValue="+1 (415) 555-0100" />
        </Field>
        <Field label="Job title">
          <input className="field" defaultValue={USER.role} />
        </Field>
        <Field label="Time zone">
          <select className="field" defaultValue="pt">
            <option value="pt">Pacific Time (PT)</option>
            <option value="et">Eastern Time (ET)</option>
            <option value="utc">UTC</option>
          </select>
        </Field>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit">Save changes</Button>
        {saved && (
          <span className="flex items-center gap-1.5 text-[12px] text-emerald-400">
            <Check className="h-4 w-4" /> Saved successfully
          </span>
        )}
      </div>
    </form>
  );
}
