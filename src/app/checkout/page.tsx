"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Check,
  CreditCard,
  Info,
  Landmark,
  MessageCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { storeConfig } from "@/config/store";
import { deliveryFeeFor, useStore } from "@/context/StoreContext";
import { formatNaira } from "@/lib/format";
import type { Order } from "@/lib/types";

const paymentMethods = [
  {
    id: "Paystack",
    label: "Paystack",
    desc: "Debit card, Apple Pay & bank transfer",
    icon: CreditCard,
    note: "Demo integration placeholder — add your Paystack public key in src/config/store.ts to go live.",
    status: "Awaiting payment" as Order["paymentStatus"],
  },
  {
    id: "Flutterwave",
    label: "Flutterwave",
    desc: "Cards, USSD, mobile money & transfers",
    icon: CreditCard,
    note: "Demo integration placeholder — add your Flutterwave public key in src/config/store.ts to go live.",
    status: "Awaiting payment" as Order["paymentStatus"],
  },
  {
    id: "Pay on Delivery",
    label: "Pay on Delivery",
    desc: "Cash or transfer when your rider arrives (Lagos only)",
    icon: Truck,
    note: "Available for Lagos Island & Mainland deliveries.",
    status: "Pay on Delivery" as Order["paymentStatus"],
  },
  {
    id: "Bank Transfer",
    label: "Direct Bank Transfer",
    desc: "Transfer to our Nigerian business account",
    icon: Landmark,
    note: `${storeConfig.payments.bankDetails.bank} · ${storeConfig.payments.bankDetails.accountName} · ${storeConfig.payments.bankDetails.accountNumber}`,
    status: "Awaiting payment" as Order["paymentStatus"],
  },
  {
    id: "WhatsApp Confirmation",
    label: "Confirm via WhatsApp",
    desc: "Send your order to our team and pay by transfer on chat",
    icon: MessageCircle,
    note: "Our team will confirm stock, delivery fee and send payment details within minutes.",
    status: "WhatsApp Confirmation" as Order["paymentStatus"],
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    subtotal,
    discount,
    promoCode,
    deliveryZoneId,
    setDeliveryZoneId,
    placeOrder,
  } = useStore();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    note: "",
  });
  const [payment, setPayment] = useState("Paystack");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const afterDiscount = subtotal - discount;
  const deliveryFee = deliveryFeeFor(afterDiscount, deliveryZoneId);
  const total = afterDiscount + deliveryFee;
  const selectedMethod = paymentMethods.find((m) => m.id === payment)!;

  const setField = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setError("Your bag is empty. Add a piece before checking out.");
      return;
    }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim()) {
      setError("Please complete your name, phone number, delivery address and city.");
      return;
    }
    const phoneDigits = form.phone.replace(/[^0-9]/g, "");
    if (phoneDigits.length < 10) {
      setError("Please enter a valid Nigerian phone number (e.g. 0803 123 4567).");
      return;
    }
    if (payment === "Pay on Delivery" && !deliveryZoneId.startsWith("lagos")) {
      setError("Pay on Delivery is only available for Lagos addresses. Choose another payment method.");
      return;
    }
    setError("");
    setSubmitting(true);
    const order = placeOrder(
      {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        zoneId: deliveryZoneId,
        note: form.note.trim() || undefined,
      },
      payment,
      selectedMethod.status
    );
    router.push(`/order-confirmation?order=${order.id}`);
  };

  if (cart.length === 0) {
    return (
      <div className="edge py-24 text-center">
        <h1 className="heading-lg">Your bag is empty</h1>
        <p className="lead mx-auto mt-5">
          Add something you love before heading to checkout.
        </p>
        <Link href="/shop" className="btn btn-primary mt-7">
          Shop the Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="edge py-10 sm:py-14">
      <Link href="/cart" className="ulink text-[15px]">
        <ArrowLeft className="h-4 w-4" /> Back to bag
      </Link>
      <p className="kicker mt-8">Almost yours</p>
      <h1 className="heading-lg">Checkout.</h1>
      <p className="lead mt-5">
        Clear prices in Naira, Lagos and nationwide delivery, and a WhatsApp confirmation from our team.
      </p>

      <form onSubmit={submit} className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="space-y-12">
          {/* Customer details */}
          <section className="border-t border-[var(--ink)] pt-6">
            <h2 className="text-[28px] font-bold tracking-[-0.04em]">1. Your details</h2>
            <p className="mt-2 text-[15px] text-[var(--muted)]">
              We&apos;ll use these to confirm your order and arrange delivery.
            </p>
            <div className="form mt-6">
              <div>
                <label className="field-label" htmlFor="co-name">Full Name *</label>
                <input id="co-name" className="field" required value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="e.g. Adaeze Okafor" autoComplete="name" />
              </div>
              <div>
                <label className="field-label" htmlFor="co-phone">Phone / WhatsApp Number *</label>
                <input id="co-phone" className="field" required type="tel" value={form.phone} onChange={(e) => setField("phone", e.target.value)} placeholder="0803 123 4567" autoComplete="tel" />
              </div>
              <div className="full">
                <label className="field-label" htmlFor="co-email">Email Address</label>
                <input id="co-email" className="field" type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} placeholder="you@example.com" autoComplete="email" />
              </div>
            </div>
          </section>

          {/* Delivery address */}
          <section className="border-t border-[var(--ink)] pt-6">
            <h2 className="text-[28px] font-bold tracking-[-0.04em]">2. Delivery address</h2>
            <div className="form mt-6">
              <div className="full">
                <label className="field-label" htmlFor="co-zone">Delivery Zone *</label>
                <select
                  id="co-zone"
                  className="field"
                  value={deliveryZoneId}
                  onChange={(e) => setDeliveryZoneId(e.target.value)}
                >
                  {storeConfig.deliveryZones.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.label} — {z.fee === 0 ? "Free" : formatNaira(z.fee)}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-[var(--muted)]">
                  {storeConfig.deliveryZones.find((z) => z.id === deliveryZoneId)?.eta}
                  {deliveryFee === 0 && afterDiscount >= storeConfig.freeShippingThreshold && (
                    <span className="ml-1 font-semibold text-[#2F6B4F]">· Free delivery unlocked</span>
                  )}
                </p>
              </div>
              <div className="full">
                <label className="field-label" htmlFor="co-address">Street Address &amp; Landmark *</label>
                <input id="co-address" className="field" required value={form.address} onChange={(e) => setField("address", e.target.value)} placeholder="House number, street, closest landmark" autoComplete="street-address" />
              </div>
              <div>
                <label className="field-label" htmlFor="co-city">City / Area *</label>
                <input id="co-city" className="field" required value={form.city} onChange={(e) => setField("city", e.target.value)} placeholder="e.g. Lekki Phase 1, Lagos" autoComplete="address-level2" />
              </div>
              <div>
                <label className="field-label" htmlFor="co-note">Delivery Note (Optional)</label>
                <input id="co-note" className="field" value={form.note} onChange={(e) => setField("note", e.target.value)} placeholder="e.g. Call on arrival, gate code" />
              </div>
            </div>
          </section>

          {/* Payment */}
          <section className="border-t border-[var(--ink)] pt-6">
            <h2 className="text-[28px] font-bold tracking-[-0.04em]">3. Payment method</h2>
            <p className="mt-2 text-[15px] text-[var(--muted)]">
              Choose how you&apos;d like to pay. All amounts are in Nigerian Naira.
            </p>
            <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {paymentMethods.map((m) => {
                const Icon = m.icon;
                const active = payment === m.id;
                return (
                  <label
                    key={m.id}
                    className={`flex cursor-pointer items-start gap-3 py-4 transition ${
                      active ? "text-[var(--accent)]" : "text-[var(--ink)] hover:text-[var(--accent)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={m.id}
                      checked={active}
                      onChange={() => setPayment(m.id)}
                      className="mt-1 accent-[var(--accent)]"
                    />
                    <Icon className="mt-0.5 h-5 w-5 shrink-0" />
                    <div className="flex-1">
                      <p className="text-[16px] font-semibold">{m.label}</p>
                      <p className="mt-0.5 text-[14px] text-[var(--muted)]">{m.desc}</p>
                      {active && (
                        <p className="mt-2 flex items-start gap-1.5 text-[13px] leading-relaxed text-[var(--ink)]">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          {m.note}
                        </p>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
            <p className="mt-5 flex items-start gap-2 text-[13px] leading-relaxed text-[var(--muted)]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
              <span>
                <strong className="text-[var(--ink)]">Template demo:</strong> Paystack and Flutterwave are ready-to-connect placeholders. Add your public keys in <code>src/config/store.ts</code> — no live charges are made here.
              </span>
            </p>
          </section>
        </div>

        {/* Order summary */}
        <aside className="border-t border-[var(--ink)] pt-6 lg:sticky lg:top-28">
          <h2 className="text-[28px] font-bold tracking-[-0.04em]">Your order</h2>
          <ul className="mt-5 divide-y divide-[var(--border)]">
            {cart.map((item) => (
              <li key={item.key} className="flex gap-3 py-3.5">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[6px] bg-[var(--paper)]">
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--ink)] px-1 text-[10px] font-bold text-white">
                    {item.qty}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium leading-snug">{item.name}</p>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">{item.size} · {item.color}</p>
                </div>
                <span className="text-sm font-semibold">{formatNaira(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4 text-sm">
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
            <div className="flex justify-between border-t border-[var(--border)] pt-3 text-lg font-semibold">
              <span>Total</span>
              <span>{formatNaira(total)}</span>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-[6px] bg-[var(--paper)] p-3.5 text-[14px] text-[var(--ink)]">
              {error}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn btn-primary mt-5 w-full">
            <Check className="h-4 w-4" />
            {submitting ? "Placing Order..." : `Place Order · ${formatNaira(total)}`}
          </button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-[var(--muted)]">
            By placing your order you agree to our{" "}
            <Link href="/shipping-returns" className="underline underline-offset-2">Shipping &amp; Returns</Link> policy.
          </p>
        </aside>
      </form>
    </div>
  );
}
