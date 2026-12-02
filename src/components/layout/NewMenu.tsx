"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Building2, ChevronDown, Handshake, Plus, Target, UserSquare2 } from "lucide-react";
import { useGsapScope } from "@/hooks/useGsapScope";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { label: "New Lead", href: "/leads", icon: Target },
  { label: "New Deal", href: "/deals", icon: Handshake },
  { label: "New Contact", href: "/contacts", icon: UserSquare2 },
  { label: "New Account", href: "/accounts", icon: Building2 },
];

function Menu({ onSelect }: { onSelect: () => void }) {
  const ref = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el, { opacity: 0, y: -8, scale: 0.96, duration: 0.25, ease: "power3.out", transformOrigin: "top right" });
    gsap.from(el.children, { opacity: 0, x: 8, stagger: 0.05, duration: 0.3, delay: 0.05 });
  }, []);

  return (
    <div
      ref={ref}
      className="surface absolute right-0 z-30 mt-2 w-44 overflow-hidden p-1.5 shadow-2xl"
      role="menu"
    >
      {OPTIONS.map(({ label, href, icon: Icon }) => (
        <Link
          key={label}
          href={href}
          role="menuitem"
          onClick={onSelect}
          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] text-slate-300 transition-colors hover:bg-brand-400/10 hover:text-brand-300"
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </Link>
      ))}
    </div>
  );
}

export function NewMenu() {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div ref={wrapper} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-2 rounded-xl bg-gradient-to-b from-brand-300 to-brand-500 px-4 text-[12px] font-semibold text-ink-950 shadow-[0_10px_26px_-12px_rgba(223,189,125,0.78)] transition-all hover:brightness-110 active:scale-[0.97]"
      >
        <Plus className="h-4 w-4" strokeWidth={3} />
        New
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && <Menu onSelect={() => setOpen(false)} />}
    </div>
  );
}
