import type { Metadata } from "next";
import Link from "next/link";
import { storeConfig } from "@/config/store";
import { shippingSections } from "@/data/content";
import { formatNaira, supportWhatsappUrl } from "@/lib/format";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "Lagos same-day delivery, nationwide Nigerian shipping fees and timelines, plus our 7-day exchange and returns policy.",
};

export default function ShippingReturnsPage() {
  return (
    <>
      <section className="phero edge">
        <p className="crumb">Home / Delivery & returns</p>
        <p className="kicker">Customer care</p>
        <h1>Shipping &amp; returns.</h1>
        <p className="lead">
          Clear timelines, transparent Naira delivery fees and a fair returns policy — so you can shop with confidence.
        </p>
      </section>

      <div className="band-tight edge">
        <div className="grid gap-12 lg:grid-cols-2">
          {shippingSections.map((section) => (
            <section key={section.title} className="border-t border-[var(--ink)] pt-6">
              <h2 className="text-[clamp(26px,2.6vw,38px)] font-bold tracking-[-0.04em]">{section.title}</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)]">{section.body}</p>
              {"rows" in section && section.rows && (
                <div className="mt-7 overflow-x-auto">
                  <table className="w-full text-left text-[15px]">
                    <thead className="border-y border-[var(--border)] text-[14px] text-[var(--muted)]">
                      <tr>
                        <th className="py-3 pr-4 font-medium">Zone</th>
                        <th className="py-3 pr-4 font-medium">Fee</th>
                        <th className="py-3 font-medium">Timeline</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {section.rows.map((r) => (
                        <tr key={r.zone}>
                          <td className="py-3.5 pr-4 font-medium">{r.zone}</td>
                          <td className="py-3.5 pr-4 whitespace-nowrap font-semibold">{r.fee}</td>
                          <td className="py-3.5 text-[var(--muted)]">{r.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-16 border-t border-[var(--ink)] pt-8">
          <h2 className="heading-md">Need to arrange a return or check a delivery?</h2>
          <p className="lead mt-4">
            Send us your order number on WhatsApp and our team will handle it. Free delivery applies to Lagos orders over {formatNaira(storeConfig.freeShippingThreshold)}.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={supportWhatsappUrl(`Hello ${storeConfig.name}! I need help with a delivery or return.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              WhatsApp support
            </a>
            <Link href="/contact" className="btn btn-outline">Contact us</Link>
          </div>
        </div>
      </div>
    </>
  );
}
