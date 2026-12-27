import type { Metadata } from "next";
import Link from "next/link";
import { storeConfig } from "@/config/store";
import { supportWhatsappUrl } from "@/lib/format";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Lagos and nationwide delivery, Paystack & Flutterwave payments, WhatsApp ordering, sizing and returns at Clarenhub Store.",
};

export default function FaqPage() {
  return (
    <>
      <section className="phero edge">
        <p className="crumb">Home / FAQs</p>
        <p className="kicker">Help centre</p>
        <h1>Frequently asked questions.</h1>
        <p className="lead">
          Everything you need to know about ordering, paying and receiving your pieces across Nigeria.
        </p>
      </section>

      <section className="band-tight edge">
        <div className="max-w-[980px]">
          <FaqAccordion />
          <div className="mt-14 border-t border-[var(--ink)] pt-8">
            <h2 className="heading-sm">Still have a question?</h2>
            <p className="lead mt-4">
              Our Lagos team is one WhatsApp message away — happy to help with sizing, styling or order updates.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={supportWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                Chat on WhatsApp
              </a>
              <Link href="/contact" className="btn btn-outline">Contact page</Link>
            </div>
            <p className="mt-5 text-[14px] text-[var(--muted)]">{storeConfig.hours}</p>
          </div>
        </div>
      </section>
    </>
  );
}
