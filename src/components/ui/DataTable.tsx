"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  header: string;
  align?: "left" | "right" | "center";
  className?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  emptyMessage?: string;
}

const ALIGN = { left: "text-left", right: "text-right", center: "text-center" } as const;

/** Generic, animated table. Rows re-animate whenever the visible set changes. */
export function DataTable<T>({ rows, columns, rowKey, emptyMessage = "No results found." }: DataTableProps<T>) {
  const signature = rows.map(rowKey).join("|");

  const bodyRef = useGsapScope<HTMLTableSectionElement>((el) => {
    gsap.from(el.querySelectorAll("tr"), {
      opacity: 0,
      y: 12,
      duration: 0.45,
      stagger: 0.035,
      ease: "power2.out",
    });
  }, [signature]);

  return (
    <div data-animate className="surface overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-[12px]">
        <thead>
          <tr className="border-b border-white/[0.06] text-[10px] uppercase tracking-wider text-slate-500">
            {columns.map((col) => (
              <th key={col.key} className={cn("px-4 py-3 font-medium", ALIGN[col.align ?? "left"])}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody ref={bodyRef}>
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              className="border-b border-white/[0.04] transition-colors last:border-0 hover:bg-white/[0.03]"
            >
              {columns.map((col) => (
                <td key={col.key} className={cn("px-4 py-3 text-slate-300", ALIGN[col.align ?? "left"], col.className)}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-4 py-12 text-center text-slate-500">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
