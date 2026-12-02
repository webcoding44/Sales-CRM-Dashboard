"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV, SECONDARY_NAV } from "@/data/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { Logo } from "./Logo";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

function NavLink({ item, active, onClick }: { item: NavItem; active: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      data-nav
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-medium transition-all duration-200",
        active
          ? "bg-gradient-to-r from-brand-400/[0.14] to-brand-400/[0.025] text-white shadow-[inset_0_0_0_1px_rgba(223,189,125,0.18)]"
          : "text-slate-400 hover:bg-white/[0.035] hover:text-slate-100",
      )}
    >
      {active && <span className="absolute top-2.5 bottom-2.5 left-0 w-0.5 rounded-full bg-brand-300 shadow-[0_0_12px_rgba(223,189,125,0.5)]" />}
      <Icon
        className={cn(
          "h-[17px] w-[17px] transition-all duration-200 group-hover:scale-105",
          active ? "text-brand-200" : "text-slate-500 group-hover:text-slate-300",
        )}
      />
      {item.label}
    </Link>
  );
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        aria-label="Sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[14.5rem] flex-col border-r border-brand-300/[0.09] bg-ink-900/95 px-3.5 pt-6 pb-5 shadow-[16px_0_50px_-36px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mx-1 mb-6 border-b border-white/[0.06] px-2 pb-5">
          <Logo />
        </div>

        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-0.5" aria-label="Main">
          <p className="mb-2 px-3 text-[9px] font-semibold tracking-[0.18em] text-slate-500 uppercase">Workspace</p>
          {MAIN_NAV.map((item) => (
            <NavLink key={item.href} item={item} active={isActive(item.href)} onClick={onClose} />
          ))}
          <div className="my-5 border-t border-white/[0.06]" />
          <p className="mb-2 px-3 text-[9px] font-semibold tracking-[0.18em] text-slate-500 uppercase">Connected tools</p>
          {SECONDARY_NAV.map((item) => (
            <NavLink key={item.href} item={item} active={isActive(item.href)} onClick={onClose} />
          ))}
        </nav>
      </aside>
    </>
  );
}
