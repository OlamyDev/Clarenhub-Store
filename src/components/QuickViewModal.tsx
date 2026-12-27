"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNaira, whatsappUrl } from "@/lib/format";
import { StarRating } from "./StarRating";

export function QuickViewModal() {
  const { quickView, setQuickView, addToCart } = useStore();
  const [size, setSize] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [imageIdx, setImageIdx] = useState(0);

  if (!quickView) return null;
  const product = quickView;
  const activeSize = size || product.sizes[0];
  const activeColor = color || product.colors[0]?.name || "Default";

  const reset = () => {
    setQuickView(null);
    setSize("");
    setColor("");
    setQty(1);
    setImageIdx(0);
  };

  const waMessage = `Hello! I'd like to order ${product.name} (Size: ${activeSize}, Colour: ${activeColor}, Qty: ${qty}) at ${formatNaira(product.price * qty)}. Is it available?`;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/45 p-4"
      onClick={reset}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <div
        className="animate-fade-in relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={reset}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[15px] font-medium transition hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[4/5] bg-[var(--paper)] md:aspect-auto md:min-h-[520px]">
          <Image
            src={product.images[imageIdx] ?? product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-3 flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setImageIdx(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`relative h-14 w-12 overflow-hidden rounded-[4px] border-2 transition ${
                    i === imageIdx ? "border-[var(--ink)]" : "border-white/80"
                  }`}
                >
                  <Image src={img} alt="" fill sizes="48px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-9">
          <p className="kicker mb-3">{product.category.replace(/-/g, " ")}</p>
          <h3 className="text-[clamp(28px,3vw,40px)] font-bold leading-[1] tracking-[-0.045em]">
            {product.name}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <StarRating rating={product.rating} size={13} showValue count={product.reviewCount} />
            <span className="text-[14px] text-[var(--muted)]">· {product.stock} in stock</span>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-[24px] font-bold tracking-[-0.03em]">{formatNaira(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-[15px] text-[var(--faint)] line-through">
                {formatNaira(product.compareAtPrice)}
              </span>
            )}
          </div>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--muted)]">
            {product.description}
          </p>

          <div className="mt-6">
            <p className="field-label">Colour: {activeColor}</p>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  aria-label={`Select ${c.name}`}
                  onClick={() => setColor(c.name)}
                  className={`h-7 w-7 rounded-full border-2 transition ${
                    activeColor === c.name
                      ? "border-[var(--ink)] ring-2 ring-[var(--accent-soft)]"
                      : "border-black/10"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="field-label">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`rounded-full px-4 py-1.5 text-[14px] font-medium transition ${
                    activeSize === s
                      ? "bg-[var(--ink)] text-white"
                      : "bg-[var(--paper)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full bg-[var(--paper)] px-1.5 py-1">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="grid h-8 w-8 place-items-center rounded-full hover:bg-white"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-[15px] font-medium">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                className="grid h-8 w-8 place-items-center rounded-full hover:bg-white"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                addToCart(product, { size: activeSize, color: activeColor, qty });
                reset();
              }}
              disabled={product.stock <= 0}
              className="btn flex-1"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to bag
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
            <a href={whatsappUrl(waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp flex-1">
              Order on WhatsApp
            </a>
            <Link href={`/product/${product.slug}`} onClick={reset} className="btn btn-outline flex-1">
              Full details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
