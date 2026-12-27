"use client";

import { useState } from "react";
import Link from "next/link";
import { storeConfig } from "@/config/store";
import { supportWhatsappUrl, whatsappUrl } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "Product enquiry", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hello ${storeConfig.name}! I'm reaching out from your website.`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Topic: ${form.subject}`,
      "",
      form.message,
    ].join("\n");
    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
    setSent(true);
    showToast("Opening WhatsApp with your message");
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(storeConfig.address)}`;

  return (
    <>
      <section className="phero edge">
        <p className="crumb">Home / Contact</p>
        <p className="kicker">We&apos;re here to help</p>
        <h1>Contact {storeConfig.name}.</h1>
        <p className="lead">
          Questions about sizing, delivery, wholesale or an existing order? WhatsApp gets the fastest reply, or use the form below.
        </p>
      </section>

      <section className="band-tight edge">
        <div className="split items-start">
          <div>
            <h2 className="heading-md">Send us a message.</h2>
            <p className="mt-4 text-[16px] text-[var(--muted)]">
              Your message opens directly in WhatsApp so our Lagos team can reply right away.
            </p>
            {sent ? (
              <div className="empty mt-9 text-left">
                <h3 className="heading-sm">WhatsApp is open.</h3>
                <p className="mt-3 text-[16px] text-[var(--muted)]">
                  Hit send in WhatsApp and someone from our team will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => { setSent(false); setForm({ name: "", phone: "", email: "", subject: "Product enquiry", message: "" }); }}
                  className="btn btn-outline mt-6"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="form mt-9">
                <div>
                  <label className="field-label" htmlFor="ct-name">Your Name *</label>
                  <input id="ct-name" className="field" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
                </div>
                <div>
                  <label className="field-label" htmlFor="ct-phone">Phone / WhatsApp *</label>
                  <input id="ct-phone" className="field" required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0803 123 4567" />
                </div>
                <div>
                  <label className="field-label" htmlFor="ct-email">Email</label>
                  <input id="ct-email" className="field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </div>
                <div>
                  <label className="field-label" htmlFor="ct-subject">What can we help with?</label>
                  <select id="ct-subject" className="field" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                    <option>Product enquiry</option>
                    <option>Sizing &amp; fit advice</option>
                    <option>Order &amp; delivery tracking</option>
                    <option>Returns &amp; exchanges</option>
                    <option>Wholesale &amp; corporate gifting</option>
                  </select>
                </div>
                <div className="full">
                  <label className="field-label" htmlFor="ct-message">Message *</label>
                  <textarea id="ct-message" className="field min-h-[120px]" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us what you're looking for..." />
                </div>
                <div className="full">
                  <button type="submit" className="btn">Send via WhatsApp <span aria-hidden="true">↗</span></button>
                </div>
              </form>
            )}
          </div>

          <div className="border-t border-[var(--ink)]">
            <div className="border-b border-[var(--border)] py-7">
              <p className="kicker mb-2">Fastest</p>
              <a href={supportWhatsappUrl()} className="text-[clamp(26px,2.6vw,38px)] font-bold tracking-[-0.04em] hover:text-[var(--accent)]">
                {storeConfig.phone} ↗
              </a>
              <p className="mt-2 text-[16px] text-[var(--muted)]">
                Typical reply within 15 minutes during business hours.
              </p>
            </div>
            {[
              { title: "Lagos Studio", lines: [storeConfig.address], action: { label: "Get directions", href: mapsUrl } },
              { title: "Email", lines: [storeConfig.email, "For wholesale & partnerships"], action: { label: "Send an email", href: `mailto:${storeConfig.email}` } },
              { title: "Hours", lines: [storeConfig.hours, "Sunday: closed (WhatsApp answered Monday)"] },
            ].map((row) => (
              <div key={row.title} className="border-b border-[var(--border)] py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{row.title}</h3>
                {row.lines.map((l) => <p key={l} className="mt-1.5 text-[16px] text-[var(--muted)]">{l}</p>)}
                {row.action && (
                  <a href={row.action.href} target="_blank" rel="noopener noreferrer" className="ulink mt-3 text-[15px]">
                    {row.action.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-tight edge paper">
        <h2 className="heading-md mb-9">Quick answers.</h2>
        <FaqAccordion limit={4} />
        <div className="mt-8">
          <Link href="/faq" className="ulink">All FAQs <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
