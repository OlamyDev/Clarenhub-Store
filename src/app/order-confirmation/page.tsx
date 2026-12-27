"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle, Package } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNaira, whatsappUrl } from "@/lib/format";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const { orders } = useStore();
  const order = orders.find((o) => o.id === orderId) ?? orders[0];

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="heading-lg">No order found</h1>
        <Link href="/shop" className="btn btn-primary mt-6">Start Shopping</Link>
      </div>
    );
  }

  const waMessage = `Hello ${"Clarenhub Store"}! I just placed order ${order.id} for ${formatNaira(order.total)}.\nName: ${order.customer.name}\nPayment method: ${order.paymentMethod}\nDelivery: ${order.customer.address}, ${order.customer.city}\nPlease confirm my order and delivery timing.`;

  return (
    <div className="edge py-14 sm:py-20 max-w-[900px]">
      <div>
        <CheckCircle2 className="h-9 w-9 text-[var(--accent)]" strokeWidth={1.5} />
        <p className="kicker mt-6">Order confirmed</p>
        <h1 className="heading-lg">Thank you, {order.customer.name.split(" ")[0]}.</h1>
        <p className="lead mt-5">
          We&apos;ve received your order <strong className="text-[var(--ink)]">{order.id}</strong>. Our Lagos team will message you on WhatsApp to confirm delivery timing.
        </p>
      </div>

      <div className="mt-12 border-t border-[var(--ink)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-[var(--accent)]" />
            <h2 className="text-[24px] font-bold tracking-[-0.04em]">Order details</h2>
          </div>
          <span className="rounded-full bg-[var(--paper)] px-3.5 py-1 text-[13px] font-medium text-[var(--muted)]">
            {order.status}
          </span>
        </div>

        <ul className="divide-y divide-[var(--border)]">
          {order.items.map((item) => (
            <li key={item.key} className="flex items-center gap-3.5 py-3.5">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-[#EFEBE4]">
                <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
              </div>
              <div className="flex-1">
                <Link href={`/product/${item.slug}`} className="text-sm font-medium hover:text-[var(--accent-dark)]">
                  {item.name}
                </Link>
                <p className="text-xs text-[var(--muted)]">{item.size} · {item.color} · Qty {item.qty}</p>
              </div>
              <span className="text-sm font-semibold">{formatNaira(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-4 text-sm">
          <div className="flex justify-between text-[var(--muted)]"><span>Subtotal</span><span>{formatNaira(order.subtotal)}</span></div>
          {order.discount > 0 && <div className="flex justify-between text-[#2F6B4F]"><span>Discount ({order.promoCode})</span><span>−{formatNaira(order.discount)}</span></div>}
          <div className="flex justify-between text-[var(--muted)]"><span>Delivery ({order.customer.zoneLabel})</span><span>{order.deliveryFee === 0 ? "FREE" : formatNaira(order.deliveryFee)}</span></div>
          <div className="flex justify-between border-t border-[var(--border)] pt-3 text-base font-semibold"><span>Total</span><span>{formatNaira(order.total)}</span></div>
        </div>

        <div className="mt-6 grid gap-4 border-t border-[var(--border)] pt-5 text-xs sm:grid-cols-2">
          <div>
            <p className="field-label">Delivering To</p>
            <p className="font-medium text-[var(--ink)]">{order.customer.name}</p>
            <p className="mt-0.5 text-[var(--muted)]">{order.customer.address}, {order.customer.city}</p>
            <p className="text-[var(--muted)]">{order.customer.phone}</p>
          </div>
          <div>
            <p className="field-label">Payment</p>
            <p className="font-medium text-[var(--ink)]">{order.paymentMethod}</p>
            <p className="mt-0.5 text-[var(--muted)]">{order.paymentStatus}</p>
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp flex-1"
        >
          <MessageCircle className="h-4 w-4" />
          Confirm Order on WhatsApp
        </a>
        <Link href="/shop" className="btn btn-primary flex-1">
          Continue Shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <p className="mt-6 text-center text-xs text-[var(--muted)]">
        Want to see how the business owner tracks this order?{" "}
        <Link href="/admin" className="underline underline-offset-4 hover:text-[var(--ink)]">
          Open the Business Dashboard →
        </Link>
      </p>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-sm text-[var(--muted)]">Loading order...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
