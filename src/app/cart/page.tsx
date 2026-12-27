"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { storeConfig } from "@/config/store";
import { cartMessage, deliveryFeeFor, useStore } from "@/context/StoreContext";
import { formatNaira, whatsappUrl } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

export default function CartPage() {
  const {
    cart,
    products,
    subtotal,
    discount,
    promoCode,
    deliveryZoneId,
    setDeliveryZoneId,
    updateQty,
    removeFromCart,
    applyPromo,
    removePromo,
  } = useStore();
  const [code, setCode] = useState("");
  const [promoMsg, setPromoMsg] = useState("");

  const afterDiscount = subtotal - discount;
  const deliveryFee = cart.length ? deliveryFeeFor(afterDiscount, deliveryZoneId) : 0;
  const total = afterDiscount + deliveryFee;
  const recommendations = products.filter((p) => p.featured && !cart.some((c) => c.productId === p.id)).slice(0, 4);

  return (
    <div className="edge py-10 sm:py-14">
      <p className="kicker">Your selection</p>
      <h1 className="heading-lg">Shopping bag.</h1>
      <p className="lead mt-5">
        {cart.length === 0
          ? "Your bag is currently empty."
          : `${cart.reduce((s, i) => s + i.qty, 0)} ${cart.reduce((s, i) => s + i.qty, 0) === 1 ? "item" : "items"} ready to go.`}
      </p>

      {cart.length === 0 ? (
        <div className="empty mt-10 flex flex-col items-center">
          <ShoppingBag className="h-8 w-8 text-[var(--accent)]" strokeWidth={1.5} />
          <h2 className="heading-sm mt-6">Nothing in your bag yet</h2>
          <p className="mt-3 max-w-md text-[16px] text-[var(--muted)]">
            Explore our blazers, two-piece sets, gym wear, skincare and accessories — all ready to ship from Lagos.
          </p>
          <Link href="/shop" className="btn btn-primary mt-7">
            Explore the Collection <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
          {/* Items */}
          <div className="border-t border-[var(--border)]">
            {cart.map((item) => (
              <div key={item.key} className="flex gap-4 border-b border-[var(--border)] py-5 sm:gap-6">
                <Link
                  href={`/product/${item.slug}`}
                  className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-[6px] bg-[var(--paper)] sm:w-28"
                >
                  <Image src={item.image} alt={item.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link href={`/product/${item.slug}`} className="text-[20px] font-semibold tracking-[-0.03em] hover:text-[var(--accent)]">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        Size: {item.size} · Colour: {item.color}
                      </p>
                      <p className="mt-1 text-sm font-semibold">{formatNaira(item.price)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[var(--muted)] transition hover:text-[var(--ink)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center border border-[var(--border)]">
                      <button type="button" aria-label="Decrease quantity" onClick={() => updateQty(item.key, -1)} className="px-3 py-2 hover:bg-[var(--bg)]">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => updateQty(item.key, 1)} className="px-3 py-2 hover:bg-[var(--bg)]">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="font-semibold">{formatNaira(item.price * item.qty)}</span>
                  </div>
                </div>
              </div>
            ))}
            <Link href="/shop" className="ulink mt-6 text-[15px]">← Continue shopping</Link>
          </div>

          {/* Summary */}
          <aside className="border-t border-[var(--ink)] pt-6">
            <h2 className="text-[28px] font-bold tracking-[-0.04em]">Order summary</h2>

            <div className="mt-6">
              <p className="field-label flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5" /> Delivery Zone
              </p>
              <select
                value={deliveryZoneId}
                onChange={(e) => setDeliveryZoneId(e.target.value)}
                className="field text-sm"
                aria-label="Delivery zone"
              >
                {storeConfig.deliveryZones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.shortLabel} — {z.fee === 0 ? "Free" : formatNaira(z.fee)}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-[var(--muted)]">
                {storeConfig.deliveryZones.find((z) => z.id === deliveryZoneId)?.eta}
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const res = applyPromo(code);
                setPromoMsg(res.message);
                if (res.ok) setCode("");
              }}
              className="mt-5 border-t border-[var(--border)] pt-5"
            >
              <p className="field-label">Promo Code</p>
              <div className="flex gap-2">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="LUXE10"
                  className="field flex-1 uppercase text-sm"
                  aria-label="Promo code"
                />
                <button type="submit" className="btn btn-outline min-h-[50px] px-5 text-[15px]">Apply</button>
              </div>
              {promoMsg && <p className="mt-1.5 text-xs text-[var(--muted)]">{promoMsg}</p>}
              {promoCode && (
                <button type="button" onClick={() => { removePromo(); setPromoMsg(""); }} className="mt-1.5 text-[13px] text-[var(--muted)] underline underline-offset-4">
                  Remove {promoCode}
                </button>
              )}
            </form>

            <div className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5 text-sm">
              <div className="flex justify-between text-[var(--muted)]">
                <span>Subtotal</span>
                <span>{formatNaira(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#2F6B4F]">
                  <span>Discount ({promoCode})</span>
                  <span>−{formatNaira(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--muted)]">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "FREE" : formatNaira(deliveryFee)}</span>
              </div>
              {afterDiscount >= storeConfig.freeShippingThreshold && deliveryZoneId.startsWith("lagos") && (
                <p className="text-xs text-[#2F6B4F]">✓ Complimentary Lagos delivery unlocked</p>
              )}
              <div className="flex justify-between border-t border-[var(--border)] pt-3 text-lg font-semibold">
                <span>Total</span>
                <span>{formatNaira(total)}</span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <Link href="/checkout" className="btn btn-primary w-full">
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl(cartMessage(cart, total))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Send Order via WhatsApp
              </a>
            </div>
            <p className="mt-4 text-center text-[11px] text-[var(--muted)]">
              Secure checkout via Paystack &amp; Flutterwave · Pay on Delivery in Lagos
            </p>
          </aside>
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="mt-20 border-t border-[var(--border)] pt-14">
          <h2 className="heading-md mb-8">Pairs well with.</h2>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4">
            {recommendations.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
