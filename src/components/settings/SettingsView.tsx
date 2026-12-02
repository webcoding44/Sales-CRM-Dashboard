"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { Bell, ShieldCheck, User } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useGsapScope } from "@/hooks/useGsapScope";
import { cn } from "@/lib/utils";
import { NotificationSettings } from "./NotificationSettings";
import { ProfileForm } from "./ProfileForm";
import { SecuritySettings } from "./SecuritySettings";

const TABS = [
  { id: "profile", label: "Profile", icon: User, panel: ProfileForm },
  { id: "notifications", label: "Notifications", icon: Bell, panel: NotificationSettings },
  { id: "security", label: "Security", icon: ShieldCheck, panel: SecuritySettings },
] as const;

export function SettingsView() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("profile");
  const Panel = TABS.find((t) => t.id === active)!.panel;

  useEffect(() => {
    const syncTabWithHash = () => {
      const selectedTab = TABS.find((tab) => tab.id === window.location.hash.slice(1));
      if (selectedTab) setActive(selectedTab.id);
    };

    syncTabWithHash();
    window.addEventListener("hashchange", syncTabWithHash);
    return () => window.removeEventListener("hashchange", syncTabWithHash);
  }, []);

  const panelRef = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el, { opacity: 0, y: 14, duration: 0.45, ease: "power3.out", clearProps: "transform,opacity" });
  }, [active]);

  return (
    <div className="grid gap-4 lg:grid-cols-[14rem_1fr]">
      <Card className="h-fit p-2">
        <nav className="flex gap-1 lg:flex-col" aria-label="Settings sections">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActive(id)}
              className={cn(
                "flex flex-1 items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all lg:flex-none",
                active === id
                  ? "bg-brand-400/15 text-brand-300 shadow-[inset_0_0_0_1px_rgba(45,212,191,0.25)]"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </nav>
      </Card>

      <Card bodyClassName="p-1">
        <div ref={panelRef} className="p-3">
          <Panel />
        </div>
      </Card>
    </div>
  );
}
