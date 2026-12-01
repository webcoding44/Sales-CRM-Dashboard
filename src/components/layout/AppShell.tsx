"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { PageToolbar } from "./PageToolbar";
import { PageTransition } from "./PageTransition";

/** Application frame: fixed sidebar, sticky top bar and animated page area. */
export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen lg:pl-[13.25rem]">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex min-h-screen flex-col">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main className="flex-1 px-4 pb-10 sm:px-6">
          <PageToolbar />
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}
