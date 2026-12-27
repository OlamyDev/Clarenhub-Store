"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

type Tab = "Bestsellers" | "New in" | "Under ₦50,000";
const TABS: Tab[] = ["Bestsellers", "New in", "Under ₦50,000"];

export function FeaturedProducts() {
  const { products } = useStore();
  const [tab, setTab] = useState<Tab>("Bestsellers");

  const items = useMemo(() => {
    if (tab === "Bestsellers") return products.filter((p) => p.featured).slice(0, 8);
    if (tab === "New in") return products.filter((p) => p.newArrival).slice(0, 8);
    return products.filter((p) => p.price < 50000).slice(0, 8);
  }, [products, tab]);

  const href =
    tab === "New in"
      ? "/shop?sort=newest"
      : tab === "Under ₦50,000"
      ? "/shop?max=50000"
      : "/shop?sort=popular";

  return (
    <section className="band edge">
      <Reveal>
        <div className="shead">
          <div>
            <p className="kicker">The edit</p>
            <h2 className="heading-lg">Pieces worth keeping.</h2>
          </div>
          <p className="lead max-w-sm">
            Customer favourites, fresh drops and everyday essentials — priced in Naira and ready to ship from Lagos.
          </p>
        </div>
      </Reveal>

      <div className="mb-9 flex items-center gap-7 overflow-x-auto border-b border-[var(--border)] no-scrollbar">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`relative whitespace-nowrap pb-3.5 text-[16px] font-medium transition-colors ${
              tab === t ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {t}
            {tab === t && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ink)]" />}
          </button>
        ))}
        <a href={href} className="ulink ml-auto hidden whitespace-nowrap pb-3 text-[15px] sm:inline-flex">
          View this edit <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
        {items.map((product, i) => (
          <Reveal key={product.id} delay={(i % 4) * 60}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>

      <div className="mt-12">
        <a href={href} className="btn btn-outline">
          See more in this edit <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
