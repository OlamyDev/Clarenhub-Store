"use client";

import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/context/StoreContext";

export function PromoCodeBanner() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useStore();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("LUXE10");
      setCopied(true);
      showToast("Code LUXE10 copied — apply it in your bag");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast("Use code LUXE10 at checkout for 10% off");
    }
  };

  return (
    <section className="tealbg band edge" style={{ background: "#0b3a32" }}>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="kicker">Welcome offer</p>
          <h2 className="text-[clamp(42px,6.4vw,100px)] font-bold leading-[0.94] tracking-[-0.05em] max-w-[14ch]">
            10% off your first order.
          </h2>
          <p className="lead mt-6 text-[#c3d2cd]">
            Valid across every category, online and on WhatsApp. Copy the code and apply it in your bag.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copy}
              className="btn btn-light min-h-[52px] font-medium tracking-[0.06em]"
            >
              LUXE10
              {copied ? <Check className="h-4 w-4 text-[var(--accent)]" /> : <Copy className="h-4 w-4" />}
            </button>
            <Link href="/shop" className="ulink text-white">
              Shop the collection <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="media relative hidden h-[260px] w-[200px] lg:block">
          <img src="/images/lookbook-3.jpg" alt="Clarenhub Store styled look" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
