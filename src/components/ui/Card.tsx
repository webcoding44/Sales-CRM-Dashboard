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
    <section data-animate className={cn("surface flex min-w-0 flex-col p-4 sm:p-5", className)}>
      {hasHeader && (
        <header className="mb-4 flex items-center justify-between gap-3 border-b border-white/[0.055] pb-3.5">
          {title && <h2 className="text-sm font-semibold tracking-[-0.02em] text-white">{title}</h2>}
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
