import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  title?: string;
  /** Small text link shown on the right of the header (e.g. "View all"). */
  action?: { label: string; href: string };
  headerRight?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

/** Base surface used by every dashboard module. Participates in the page entrance animation. */
export function Card({ title, action, headerRight, className, bodyClassName, children }: CardProps) {
  const hasHeader = title || action || headerRight;

  return (
    <section data-animate className={cn("surface flex flex-col p-4", className)}>
      {hasHeader && (
        <header className="mb-3 flex items-center justify-between gap-3">
          {title && <h2 className="text-[13px] font-semibold tracking-tight text-white">{title}</h2>}
          <div className="flex items-center gap-2">
            {headerRight}
            {action && (
              <Link
                href={action.href}
                className="text-[11px] font-medium text-slate-400 transition-colors hover:text-brand-300"
              >
                {action.label}
              </Link>
            )}
          </div>
        </header>
      )}
      <div className={cn("min-h-0 flex-1", bodyClassName)}>{children}</div>
    </section>
  );
}
