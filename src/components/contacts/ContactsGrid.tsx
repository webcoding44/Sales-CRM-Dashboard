"use client";

import { useMemo, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import gsap from "gsap";
import { Avatar } from "@/components/ui/Avatar";
import { FilterBar } from "@/components/ui/FilterBar";
import { CONTACTS } from "@/data/crm";
import { useGsapScope } from "@/hooks/useGsapScope";

export function ContactsGrid() {
  const [search, setSearch] = useState("");

  const contacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CONTACTS.filter((c) => !q || `${c.name} ${c.company} ${c.title}`.toLowerCase().includes(q));
  }, [search]);

  const gridRef = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el.children, { opacity: 0, y: 18, scale: 0.97, duration: 0.5, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity" });
  }, [contacts.length]);

  return (
    <div className="space-y-4">
      <FilterBar search={search} onSearch={setSearch} placeholder="Search contacts..." />

      <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {contacts.map((contact) => (
          <article key={contact.id} className="surface surface-hover p-5">
            <div className="flex items-center gap-3">
              <Avatar name={contact.name} size="lg" />
              <div className="min-w-0">
                <h3 className="truncate text-[14px] font-semibold text-white">{contact.name}</h3>
                <p className="truncate text-[12px] text-slate-400">{contact.title}</p>
                <p className="truncate text-[12px] font-medium text-brand-300">{contact.company}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5 text-[12px] text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-500" /> {contact.email}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-slate-500" /> {contact.phone}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-slate-500" /> {contact.location}
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {contact.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
        {contacts.length === 0 && <p className="col-span-full py-16 text-center text-sm text-slate-500">No contacts found.</p>}
      </div>
    </div>
  );
}
