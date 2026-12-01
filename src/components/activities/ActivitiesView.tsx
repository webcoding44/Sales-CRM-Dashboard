"use client";

import { useMemo, useState } from "react";
import gsap from "gsap";
import { Card } from "@/components/ui/Card";
import { FilterBar } from "@/components/ui/FilterBar";
import { ACTIVITIES, ACTIVITY_TYPES, ACTIVITY_TYPE_MAP } from "@/data/analytics";
import { useGsapScope } from "@/hooks/useGsapScope";
import type { ActivityItem } from "@/types";
import { TimelineItem } from "./TimelineItem";

function groupByDay(items: ActivityItem[]): [string, ActivityItem[]][] {
  const groups = new Map<string, ActivityItem[]>();
  items.forEach((item) => {
    const key = item.day ?? "Earlier";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  });
  return Array.from(groups.entries());
}

export function ActivitiesView() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const groups = useMemo(() => {
    const q = search.trim().toLowerCase();
    const allowed = ACTIVITY_TYPE_MAP[type];
    return groupByDay(
      ACTIVITIES.filter(
        (a) => allowed.includes(a.type) && (!q || `${a.title} ${a.description}`.toLowerCase().includes(q)),
      ),
    );
  }, [search, type]);

  const signature = groups.map(([, items]) => items.map((i) => i.id).join()).join("|");

  const listRef = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el.querySelectorAll("li"), { opacity: 0, x: -16, duration: 0.45, stagger: 0.05, ease: "power2.out" });
  }, [signature]);

  return (
    <div className="space-y-4">
      <FilterBar
        search={search}
        onSearch={setSearch}
        placeholder="Search activities..."
        options={ACTIVITY_TYPES}
        active={type}
        onActive={setType}
      />

      <Card>
        <div ref={listRef} className="space-y-6">
          {groups.map(([day, items]) => (
            <div key={day}>
              <h3 className="mb-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">{day}</h3>
              <ul>
                {items.map((item, index) => (
                  <TimelineItem key={item.id} item={item} isLast={index === items.length - 1} />
                ))}
              </ul>
            </div>
          ))}
          {groups.length === 0 && <p className="py-12 text-center text-sm text-slate-500">No activities found.</p>}
        </div>
      </Card>
    </div>
  );
}
