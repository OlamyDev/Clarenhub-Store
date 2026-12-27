"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { cartMessage, useStore } from "@/context/StoreContext";
import { formatNaira, whatsappUrl } from "@/lib/format";
import { storeConfig } from "@/config/store";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    cartCount,
    subtotal,
    discount,
    promoCode,
    updateQty,
    removeFromCart,
    applyPromo,
    removePromo,
  } = useStore();
  const [code, setCode] = useState("");
  const [promoMsg, setPromoMsg] = useState("");

  if (!cartOpen) return null;

  const total = subtotal - discount;

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end bg-black/45"
      onClick={() => setCartOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="animate-slide-in-right flex h-full w-full max-w-[450px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
          <div className="flex items-baseline gap-2.5">
            <h2 className="text-[26px] font-bold tracking-[-0.04em]">Your bag</h2>
            <span className="text-[14px] text-[var(--muted)]">({cartCount})</span>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={() => setCartOpen(false)}
            className="text-[15px] font-medium text-[var(--muted)] transition hover:text-[var(--ink)]"
          >
            Close ✕
          </button>
        </div>

        {subtotal >= storeConfig.freeShippingThreshold && (
          <div className="border-b border-[var(--border)] bg-[var(--paper)] px-6 py-3 text-center text-[14px] text-[var(--ink)]">
            Free Lagos delivery unlocked.
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-8 w-8 text-[var(--accent)]" strokeWidth={1.4} />
              <h3 className="heading-md mt-6">Your bag is empty</h3>
              <p className="mt-3 max-w-xs text-[16px] text-[var(--muted)]">
                Discover pieces curated for the way you live, work and celebrate in Nigeria.
              </p>
              <Link href="/shop" onClick={() => setCartOpen(false)} className="btn mt-7">
                Explore the collection <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border)]">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-4 py-5">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="relative h-28 w-22 shrink-0 overflow-hidden rounded-[6px] bg-[var(--paper)]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="text-[16px] font-semibold leading-snug tracking-[-0.02em] hover:text-[var(--accent)]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => removeFromCart(item.key)}
                          className="text-[var(--faint)] transition hover:text-[var(--ink)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-[14px] text-[var(--muted)]">
                        {item.size} · {item.color}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full bg-[var(--paper)] px-1.5 py-1">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQty(item.key, -1)}
                          className="grid h-7 w-7 place-items-center rounded-full hover:bg-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-[14px] font-medium">{item.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQty(item.key, 1)}
                          className="grid h-7 w-7 place-items-center rounded-full hover:bg-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-[15px] font-semibold">
                        {formatNaira(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[var(--border)] px-6 py-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const res = applyPromo(code);
                setPromoMsg(res.message);
                if (res.ok) setCode("");
              }}
              className="mb-5"
            >
              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <label className="field-label" htmlFor="drawer-promo">Promo code</label>
                  <input
                    id="drawer-promo"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Try LUXE10"
                    className="field text-[16px]"
                    aria-label="Promo code"
                  />
                </div>
                <button type="submit" className="btn btn-outline min-h-[50px] px-5 text-[15px]">
                  Apply
                </button>
              </div>
              {promoMsg && <p className="mt-2 text-[14px] text-[var(--muted)]">{promoMsg}</p>}
              {promoCode && (
                <button
                  type="button"
                  onClick={() => {
                    removePromo();
                    setPromoMsg("");
                  }}
                  className="mt-1 text-[13px] text-[var(--muted)] underline underline-offset-4"
                >
                  Remove {promoCode}
                </button>
              )}
            </form>

            <div className="space-y-1.5 text-[15px]">
              <div className="flex justify-between text-[var(--muted)]">
                <span>Subtotal</span>
                <span>{formatNaira(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[var(--accent)]">
                  <span>Discount ({promoCode})</span>
                  <span>−{formatNaira(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[13px] text-[var(--muted)]">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between border-t border-[var(--border)] pt-3 text-[19px] font-bold tracking-[-0.03em]">
                <span>Estimated total</span>
                <span>{formatNaira(total)}</span>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <Link href="/checkout" onClick={() => setCartOpen(false)} className="btn w-full">
                Proceed to checkout <span aria-hidden="true">↗</span>
              </Link>
              <a
                href={whatsappUrl(cartMessage(cart, total))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Order via WhatsApp
              </a>
              <Link
                href="/cart"
                onClick={() => setCartOpen(false)}
                className="ulink mx-auto mt-1 text-[14px] text-[var(--muted)]"
              >
                View full bag
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
