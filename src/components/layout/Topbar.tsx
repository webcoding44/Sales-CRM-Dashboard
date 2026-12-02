"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { ALL_NAV, MAIN_NAV, USER } from "@/data/navigation";
import { Avatar } from "@/components/ui/Avatar";

interface TopbarProps {
  onMenu: () => void;
}

export function Topbar({ onMenu }: TopbarProps) {
  const pathname = usePathname();
  const searchRef = useRef<HTMLInputElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const current =
    ALL_NAV.find((item) => (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))) ?? MAIN_NAV[0];

  // ⌘K / Ctrl+K focuses the global search
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (!profileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!profileMenuRef.current?.contains(event.target as Node)) setProfileMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileMenuOpen]);

  return (
    <header className="sticky top-0 z-20 flex min-h-[76px] items-center gap-4 border-b border-white/[0.055] bg-ink-950/75 px-4 py-3 backdrop-blur-2xl sm:px-6 lg:px-9">
      <button
        type="button"
        onClick={onMenu}
        aria-label="Open menu"
        className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
      >
        <Menu className="h-4 w-4" />
      </button>

      <div className="min-w-0 flex-1 lg:flex-none lg:basis-[25%]">
        <h1 className="truncate text-lg font-semibold tracking-[-0.035em] text-white sm:text-[21px]">{current.title}</h1>
        <p className="hidden truncate text-[11px] text-slate-400 sm:block">{current.subtitle}</p>
      </div>

      <div className="relative hidden max-w-lg flex-1 md:block">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          ref={searchRef}
          placeholder="Search deals, contacts, accounts..."
          className="field h-11 rounded-2xl pr-12 pl-10"
        />
        <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-500">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-transparent p-2.5 text-slate-400 transition-colors hover:border-white/[0.07] hover:bg-white/[0.04] hover:text-brand-200"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="pulse-ring absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
            3
          </span>
        </button>

        <div ref={profileMenuRef} className="relative">
          <button
            type="button"
            aria-label="Open profile menu"
            aria-haspopup="menu"
            aria-expanded={profileMenuOpen}
            onClick={() => setProfileMenuOpen((open) => !open)}
            className="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 transition-colors hover:bg-white/5"
          >
            <Avatar name={USER.name} size="md" />
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-[12px] font-semibold text-white">{USER.name}</span>
              <span className="mt-0.5 block text-[10px] text-slate-500">{USER.role}</span>
            </span>
            <ChevronDown className="hidden h-4 w-4 text-slate-500 sm:block" />
          </button>
          {profileMenuOpen && (
            <nav
              aria-label="Profile settings"
              className="absolute top-full right-0 z-30 mt-3 w-52 rounded-2xl border border-brand-300/10 bg-ink-850 p-1.5 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)]"
            >
              {[
                { label: "Profile", href: "/settings#profile" },
                { label: "Notifications", href: "/settings#notifications" },
                { label: "Security", href: "/settings#security" },
              ].map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setProfileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
