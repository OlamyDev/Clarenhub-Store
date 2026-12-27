"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { discountPercent, formatNaira } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addToCart, toggleWishlist, wishlist, setQuickView } = useStore();
  const saved = wishlist.includes(product.id);
  const off = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;

  return (
    <article className="group card-lift flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-[var(--paper)]">
        <Link href={`/product/${product.slug}`} className="absolute inset-0 block">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="product-image object-cover"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} — alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="product-image object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {soldOut && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[var(--ink)] px-3 py-1 text-[12px] font-medium text-white">
            Sold out
          </span>
        )}

        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <button
            type="button"
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            onClick={() => toggleWishlist(product.id)}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/90 transition hover:bg-white"
          >
            <Heart
              className={`h-4 w-4 transition ${
                saved ? "fill-[var(--accent)] text-[var(--accent)]" : "text-[var(--ink)]"
              }`}
            />
          </button>
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={() => setQuickView(product)}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/90 opacity-0 transition hover:bg-white focus-visible:opacity-100 group-hover:opacity-100 max-md:opacity-100"
          >
            <Eye className="h-4 w-4 text-[var(--ink)]" />
          </button>
        </div>

        <button
          type="button"
          disabled={soldOut}
          onClick={() => addToCart(product)}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-full bg-white/95 py-2.5 text-[14px] font-medium text-[var(--ink)] opacity-0 backdrop-blur-sm transition hover:bg-[var(--ink)] hover:text-white focus-visible:opacity-100 group-hover:opacity-100 max-md:opacity-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
          {soldOut ? "Sold out" : "Add to bag"}
        </button>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="text-[13.5px] text-[var(--muted)]">
          {product.category.replace(/-/g, " ")}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className="mt-1 text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] transition-colors hover:text-[var(--accent)]"
        >
          {product.name}
        </Link>
        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-[16px] font-semibold">{formatNaira(product.price)}</span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <>
              <span className="text-[14px] text-[var(--faint)] line-through">
                {formatNaira(product.compareAtPrice)}
              </span>
              {off > 0 && <span className="text-[13px] font-medium text-[var(--accent)]">−{off}%</span>}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
