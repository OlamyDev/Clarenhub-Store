"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { formatNaira } from "@/lib/format";

const POPULAR = ["Blazer", "Two-Piece", "Gym Wear", "Vitamin C", "Tote Bag", "Heels", "Adire"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, products } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.replace(/-/g, " ").includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [query, products]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[85] bg-black/45"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div
        className="animate-fade-in mx-auto w-full max-w-3xl bg-white shadow-2xl sm:mt-12"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) {
              setSearchOpen(false);
              window.location.href = `/shop?q=${encodeURIComponent(query.trim())}`;
            }
          }}
          className="flex items-center gap-3 border-b border-[var(--border)] px-6 py-5 sm:px-8"
        >
          <Search className="h-5 w-5 shrink-0 text-[var(--accent)]" strokeWidth={1.8} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blazers, gym wear, skincare, bags..."
            className="flex-1 bg-transparent text-[18px] outline-none placeholder:text-[var(--faint)]"
            aria-label="Search query"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-[14px] text-[var(--muted)] hover:text-[var(--ink)]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="text-[15px] font-medium text-[var(--muted)] hover:text-[var(--ink)]"
          >
            Close ✕
          </button>
        </form>

        <div className="max-h-[75vh] overflow-y-auto p-6 sm:p-8">
          {!query.trim() ? (
            <>
              <p className="kicker">Popular searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full bg-[var(--paper)] px-4 py-2 text-[15px] font-medium transition hover:bg-[var(--ink)] hover:text-white"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <p className="kicker mt-8">Shop categories</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop?category=${cat.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="text-[15px] text-[var(--muted)] transition hover:text-[var(--accent)]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </>
          ) : results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="heading-md">No matches for &ldquo;{query}&rdquo;</p>
              <p className="mt-3 text-[16px] text-[var(--muted)]">
                Try another keyword, or browse our full collection.
              </p>
              <Link
                href={`/shop?q=${encodeURIComponent(query)}`}
                onClick={() => setSearchOpen(false)}
                className="btn btn-outline mt-6"
              >
                See all results
              </Link>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[var(--border)]">
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="group flex items-center gap-4 py-3.5 transition hover:bg-[var(--paper)]"
                  >
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[6px] bg-[var(--paper)]">
                      <Image src={p.images[0]} alt={p.name} fill sizes="56px" className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[13px] text-[var(--muted)]">
                        {p.category.replace(/-/g, " ")}
                      </p>
                      <p className="text-[17px] font-semibold tracking-[-0.02em] group-hover:text-[var(--accent)]">
                        {p.name}
                      </p>
                    </div>
                    <span className="text-[15px] font-semibold">{formatNaira(p.price)}</span>
                  </Link>
                ))}
              </div>
              <Link
                href={`/shop?q=${encodeURIComponent(query)}`}
                onClick={() => setSearchOpen(false)}
                className="ulink mt-6 text-[15px]"
              >
                View all results for &ldquo;{query}&rdquo; <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
