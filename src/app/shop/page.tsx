"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, getCategory } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

const priceRanges = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "under25", label: "Under ₦25,000", min: 0, max: 25000 },
  { id: "25-50", label: "₦25,000 – ₦50,000", min: 25000, max: 50000 },
  { id: "50-100", label: "₦50,000 – ₦100,000", min: 50000, max: 100000 },
  { id: "100plus", label: "₦100,000+", min: 100000, max: Infinity },
];

const commonSizes = ["XS", "S", "M", "L", "XL", "UK 6", "UK 8", "UK 10", "UK 12", "One Size"];

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { products } = useStore();

  const categoryParam = searchParams.get("category") || "all";
  const query = searchParams.get("q") || "";
  const maxPrice = Number(searchParams.get("max")) || 0;
  const sort = searchParams.get("sort") || "featured";
  const [priceRange, setPriceRange] = useState(maxPrice > 0 ? "custom" : "all");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(query);

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") params.set(key, value);
    else params.delete(key);
    router.replace(`/shop${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  };

  const activeCategory = getCategory(categoryParam);

  const filtered = useMemo(() => {
    let list = [...products];
    if (categoryParam !== "all") {
      list = list.filter((p) => p.category === categoryParam);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.replace(/-/g, " ").includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }
    if (priceRange === "custom" && maxPrice > 0) {
      list = list.filter((p) => p.price <= maxPrice);
    } else {
      const range = priceRanges.find((r) => r.id === priceRange);
      if (range) list = list.filter((p) => p.price >= range.min && p.price < range.max);
    }
    if (selectedSizes.length) {
      list = list.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => Number(!!b.newArrival) - Number(!!a.newArrival));
        break;
      case "popular":
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    }
    return list;
  }, [products, categoryParam, query, priceRange, maxPrice, selectedSizes, sort]);

  const toggleSize = (size: string) =>
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );

  const clearAll = () => {
    setPriceRange("all");
    setSelectedSizes([]);
    setSearchInput("");
    router.replace("/shop", { scroll: false });
  };

  const hasFilters =
    categoryParam !== "all" ||
    !!query ||
    maxPrice > 0 ||
    priceRange !== "all" ||
    selectedSizes.length > 0;

  const filterUI = (
    <div className="space-y-8">
      <div>
        <p className="kicker mb-4">Categories</p>
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => updateParam("category", null)}
              className={`flex w-full items-center justify-between py-2 text-left text-sm transition ${
                categoryParam === "all"
                  ? "font-semibold text-[var(--ink)]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              All Products
              <span className="text-xs">{products.length}</span>
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => updateParam("category", cat.slug)}
                className={`flex w-full items-center justify-between py-2 text-left text-sm transition ${
                  categoryParam === cat.slug
                    ? "font-semibold text-[var(--ink)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {cat.name}
                <span className="text-xs">
                  {products.filter((p) => p.category === cat.slug).length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[var(--border)] pt-7">
        <p className="kicker mb-4">Price (₦)</p>
        <div className="space-y-2">
          {priceRanges
            .filter((r) => r.id !== "custom")
            .map((r) => (
              <label key={r.id} className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === r.id}
                  onChange={() => {
                    setPriceRange(r.id);
                    if (maxPrice) updateParam("max", null);
                  }}
                  className="accent-[var(--accent-dark)]"
                />
                <span className="text-[var(--muted)]">{r.label}</span>
              </label>
            ))}
          {priceRange === "custom" && maxPrice > 0 && (
            <p className="text-xs text-[var(--accent-dark)]">
              Showing items under ₦{maxPrice.toLocaleString("en-NG")}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-[var(--border)] pt-7">
        <p className="kicker mb-4">Size</p>
        <div className="flex flex-wrap gap-2">
          {commonSizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleSize(s)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition ${
                selectedSizes.includes(s)
                  ? "bg-[var(--ink)] text-white"
                  : "bg-[var(--paper)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="flex items-center gap-1.5 text-[14px] font-medium text-[var(--muted)] underline underline-offset-4 hover:text-[var(--ink)]"
        >
          <X className="h-3.5 w-3.5" /> Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div>
      {/* Page hero */}
      <div className="phero edge">
        <nav className="crumb flex items-center gap-1.5" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[var(--ink)]">
            {activeCategory ? activeCategory.shortName : "Shop"}
          </span>
        </nav>
        <p className="kicker">
          {activeCategory ? activeCategory.group : "The collection"}
        </p>
        <h1>
          {activeCategory ? activeCategory.name : "Shop the collection."}
        </h1>
        <p className="lead">
          {activeCategory
            ? activeCategory.description
            : "Every piece in the Clarenhub Store edit — fashion, activewear, skincare, bags, jewellery and home essentials. Clear Naira prices, nationwide delivery."}
        </p>
      </div>

      <div className="edge py-8 sm:py-10">
        {/* Toolbar */}
        <div className="mb-8 flex flex-col gap-3 border-b border-[var(--border)] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateParam("q", searchInput.trim() || null);
            }}
            className="relative w-full lg:max-w-sm"
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="field pl-9 pr-9"
            />
            {searchInput && (
              <button
                type="button"
                aria-label="Clear search input"
                onClick={() => {
                  setSearchInput("");
                  updateParam("q", null);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </form>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFilters(true)}
              className="btn btn-outline min-h-[44px] px-5 text-[15px] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
            <p className="text-xs text-[var(--muted)]">
              <strong className="text-[var(--ink)]">{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "product" : "products"}
            </p>
            <label className="flex items-center gap-2 text-xs text-[var(--muted)]">
              <span className="hidden sm:inline">Sort:</span>
              <select
                value={sort}
                onChange={(e) => updateParam("sort", e.target.value === "featured" ? null : e.target.value)}
                aria-label="Sort products"
                className="border-0 border-b border-[#c9ccc8] bg-transparent px-1 py-2 text-[15px] font-medium text-[var(--ink)] outline-none focus:border-[var(--ink)]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </label>
          </div>
        </div>

        {/* Active filter chips */}
        {hasFilters && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {activeCategory && (
              <button
                type="button"
                onClick={() => updateParam("category", null)}
                className="flex items-center gap-1.5 rounded-full bg-[var(--paper)] px-3.5 py-1.5 text-[14px] font-medium"
              >
                {activeCategory.shortName} <X className="h-3 w-3" />
              </button>
            )}
            {query && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  updateParam("q", null);
                }}
                className="flex items-center gap-1.5 rounded-full bg-[var(--paper)] px-3.5 py-1.5 text-[14px] font-medium"
              >
                “{query}” <X className="h-3 w-3" />
              </button>
            )}
            {(priceRange !== "all" || maxPrice > 0) && (
              <button
                type="button"
                onClick={() => {
                  setPriceRange("all");
                  updateParam("max", null);
                }}
                className="flex items-center gap-1.5 rounded-full bg-[var(--paper)] px-3.5 py-1.5 text-[14px] font-medium"
              >
                {maxPrice ? `Under ₦${maxPrice.toLocaleString("en-NG")}` : priceRanges.find((r) => r.id === priceRange)?.label}{" "}
                <X className="h-3 w-3" />
              </button>
            )}
            {selectedSizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toggleSize(s)}
                className="flex items-center gap-1.5 rounded-full bg-[var(--paper)] px-3.5 py-1.5 text-[14px] font-medium"
              >
                {s} <X className="h-3 w-3" />
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-[230px_1fr]">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">{filterUI}</aside>

          {/* Grid */}
          <div>
            {filtered.length === 0 ? (
              <div className="border border-[var(--border)] bg-white px-6 py-20 text-center">
                <h2 className="heading-sm">No pieces match those filters</h2>
                <p className="mx-auto mt-3 max-w-md text-[16px] text-[var(--muted)]">
                  Try widening your price range or clearing a filter. You can also ask our WhatsApp team what&apos;s just arrived.
                </p>
                <button type="button" onClick={clearAll} className="btn btn-primary mt-6">
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
                {filtered.map((product, i) => (
                  <Reveal key={product.id} delay={(i % 4) * 50}>
                    <ProductCard product={product} priority={i < 4} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilters && (
        <div
          className="fixed inset-0 z-[80] flex justify-end bg-black/50"
          onClick={() => setMobileFilters(false)}
        >
          <div
            className="animate-slide-in-right flex h-full w-full max-w-[340px] flex-col bg-[var(--surface)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <h2 className="text-[28px] font-bold tracking-[-0.04em]">Filters</h2>
              <button type="button" aria-label="Close filters" onClick={() => setMobileFilters(false)} className="p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterUI}</div>
            <div className="border-t border-[var(--border)] p-4">
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="btn btn-primary w-full"
              >
                Show {filtered.length} Products
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="edge py-24 text-[16px] text-[var(--muted)]">
          Loading the collection...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
