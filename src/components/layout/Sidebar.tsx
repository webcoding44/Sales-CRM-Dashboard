"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";
import { MAIN_NAV, SECONDARY_NAV } from "@/data/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { Logo } from "./Logo";
import { UpgradeCard } from "./UpgradeCard";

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
        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200",
        active
          ? "bg-gradient-to-r from-brand-400/20 to-brand-400/5 text-white shadow-[inset_0_0_0_1px_rgba(45,212,191,0.22)]"
          : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100",
      )}
    >
      {active && <span className="absolute top-2 bottom-2 left-0 w-0.5 rounded-full bg-brand-400" />}
      <Icon
        className={cn(
          "h-4 w-4 transition-transform duration-200 group-hover:scale-110",
          active ? "text-brand-300" : "text-slate-500 group-hover:text-slate-300",
        )}
      />
      {item.label}
    </Link>
  );
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  const ref = useGsapScope<HTMLElement>((el) => {
    gsap.from(el.querySelectorAll("[data-nav]"), {
      x: -18,
      opacity: 0,
      duration: 0.55,
      stagger: 0.04,
      ease: "power3.out",
      delay: 0.1,
    });
  }, []);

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
        ref={ref}
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[13.25rem] flex-col border-r border-white/[0.06] bg-ink-900/95 px-3 pt-5 pb-4 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="px-2 pb-6">
          <Logo />
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto pr-0.5" aria-label="Main">
          {MAIN_NAV.map((item) => (
            <NavLink key={item.href} item={item} active={isActive(item.href)} onClick={onClose} />
          ))}
          <div className="my-3 border-t border-white/[0.06]" />
          {SECONDARY_NAV.map((item) => (
            <NavLink key={item.href} item={item} active={isActive(item.href)} onClick={onClose} />
          ))}
        </nav>

        <div className="pt-4">
          <UpgradeCard />
        </div>
      </aside>
    </>
  );
}
