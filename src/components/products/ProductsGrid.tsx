"use client";

import { useMemo, useState } from "react";
import gsap from "gsap";
import { Sparkline } from "@/components/charts/Sparkline";
import { Badge } from "@/components/ui/Badge";
import { Delta } from "@/components/ui/Delta";
import { FilterBar } from "@/components/ui/FilterBar";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/crm";
import { useGsapScope } from "@/hooks/useGsapScope";
import { TONES } from "@/lib/tones";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";

export function ProductsGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const products = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) => (category === "All" || p.category === category) && (!q || `${p.name} ${p.description}`.toLowerCase().includes(q)),
    );
  }, [search, category]);

  const signature = products.map((p) => p.id).join();
  const gridRef = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el.children, { opacity: 0, y: 20, scale: 0.96, duration: 0.5, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" });
  }, [signature]);

  return (
    <div className="space-y-4">
      <FilterBar
        search={search}
        onSearch={setSearch}
        placeholder="Search products..."
        options={PRODUCT_CATEGORIES}
        active={category}
        onActive={setCategory}
      />

      <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => {
          const t = TONES[product.tone];
          const Icon = product.icon;
          return (
            <article key={product.id} className="surface surface-hover relative overflow-hidden p-5">
              <div className="flex items-start justify-between">
                <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl ring-1", t.bg, t.text, t.ring)}>
                  <Icon className="h-5 w-5" />
                </span>
                <Badge tone={product.tone} dot={false}>
                  {product.category}
                </Badge>
              </div>
              <h3 className="mt-4 text-[15px] font-semibold text-white">{product.name}</h3>
              <p className="mt-1 min-h-8 text-[12px] leading-snug text-slate-400">{product.description}</p>

              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-2xl font-bold text-white tabular-nums">{formatCurrency(product.price)}</span>
                <span className="text-[11px] text-slate-500">{product.unit}</span>
              </p>

              <div className="relative z-10 mt-3 flex items-center gap-3 text-[11px] text-slate-400">
                <span>{formatNumber(product.sold)} sold</span>
                <Delta value={product.growth} />
              </div>
              <Sparkline
                series={product.series}
                color={t.hex}
                className="pointer-events-none absolute right-0 bottom-0 h-16 w-1/2 opacity-80"
              />
            </article>
          );
        })}
        {products.length === 0 && <p className="col-span-full py-16 text-center text-sm text-slate-500">No products found.</p>}
      </div>
    </div>
  );
}
