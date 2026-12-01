"use client";

import type { ReactNode } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  search: string;
  onSearch: (value: string) => void;
  placeholder?: string;
  options?: string[];
  active?: string;
  onActive?: (value: string) => void;
  right?: ReactNode;
}

/** Search input + pill filters shared by list pages. */
export function FilterBar({ search, onSearch, placeholder = "Search...", options, active, onActive, right }: FilterBarProps) {
  return (
    <div data-animate className="flex flex-wrap items-center gap-3">
      <div className="relative w-full sm:w-64">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={placeholder}
          className="field pl-9"
        />
      </div>

      {options && (
        <div className="flex flex-wrap gap-1.5">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onActive?.(option)}
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] font-medium transition-all duration-200",
                active === option
                  ? "border-brand-400/50 bg-brand-400/15 text-brand-300"
                  : "border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {right && <div className="ml-auto flex items-center gap-2">{right}</div>}
    </div>
  );
}
