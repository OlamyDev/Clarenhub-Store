"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { storeConfig } from "@/config/store";
import { categories } from "@/data/categories";
import { supportWhatsappUrl } from "@/lib/format";

export function SiteFooter() {
  const { branding, showToast } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      showToast("Please enter a valid email address");
      return;
    }
    try {
      const prev = JSON.parse(localStorage.getItem("luxe-avenue-subscribers") || "[]");
      if (!prev.includes(email))
        localStorage.setItem("luxe-avenue-subscribers", JSON.stringify([...prev, email]));
    } catch {
      // ignore
    }
    setSubscribed(true);
    setEmail("");
    showToast("You're on the list — use LUXE10 for 10% off");
  };

  return (
    <footer className="dark pt-[clamp(64px,7vw,100px)]">
      <div className="edge">
        <div className="grid gap-10 border-b border-white/15 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="text-[clamp(30px,3vw,44px)] font-bold leading-none tracking-[-0.05em] text-white">
              {branding.name}
            </Link>
            <p className="mt-4 max-w-sm text-[15.5px] leading-relaxed text-[#b9c1bd]">
              {storeConfig.tagline}. Sourced, checked and dispatched from our Lekki studio — same-day in Lagos, nationwide by courier.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-[#e7ece9]">
              <a href={supportWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="ulink">
                {storeConfig.phone}
              </a>
              <a href={`mailto:${storeConfig.email}`} className="ulink">
                {storeConfig.email}
              </a>
            </div>
            <p className="mt-3 text-[14px] text-[#9fb3ad]">{storeConfig.address}</p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4 text-[14px] font-medium tracking-normal text-[#6f7a75]">Shop</h4>
            <Link href="/shop" className="block py-1 text-[15.5px] text-[#e7ece9] hover:text-white hover:underline hover:underline-offset-4">
              All pieces
            </Link>
            {categories.slice(0, 9).map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                className="block py-1 text-[15.5px] text-[#e7ece9] hover:text-white hover:underline hover:underline-offset-4"
              >
                {cat.shortName}
              </Link>
            ))}
          </div>

          {/* Help */}
          <div>
            <h4 className="mb-4 text-[14px] font-medium tracking-normal text-[#6f7a75]">Help</h4>
            {[
              { href: "/shipping-returns", label: "Delivery & returns" },
              { href: "/faq", label: "Frequently asked questions" },
              { href: "/contact", label: "Contact us" },
              { href: "/about", label: "About us" },
              { href: "/cart", label: "Your bag" },
              { href: "/wishlist", label: "Wishlist" },
              { href: "/admin", label: "Business dashboard" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="block py-1 text-[15.5px] text-[#e7ece9] hover:text-white hover:underline hover:underline-offset-4">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Notes */}
          <div>
            <h4 className="mb-4 text-[14px] font-medium tracking-normal text-[#6f7a75]">New drops & offers</h4>
            {subscribed ? (
              <p className="text-[15px] text-[#c3d2cd]">
                You&apos;re on the list. Use <strong className="text-white">LUXE10</strong> for 10% off your first order.
              </p>
            ) : (
              <form onSubmit={subscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for new drops"
                  className="w-full border-0 border-b border-white/25 bg-transparent pb-2.5 text-[16px] text-white outline-none placeholder:text-[#6f7a75] focus:border-white"
                />
                <button type="submit" className="btn btn-light self-start min-h-[44px] px-5 text-[15px]">
                  Join the list <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
            <p className="mt-6 text-[14px] leading-relaxed text-[#9fb3ad]">
              {branding.announcement}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-[14px] text-[#c3d2cd]">
              <a href={storeConfig.instagram} target="_blank" rel="noopener noreferrer" className="ulink">Instagram ↗</a>
              <a href={storeConfig.tiktok} target="_blank" rel="noopener noreferrer" className="ulink">TikTok ↗</a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-6 text-[14px] text-[#6f7a75]">
          <p>© {new Date().getFullYear()} {branding.name}. Built in Lagos, Nigeria.</p>
          {storeConfig.showClarenHubCredit && (
            <a href={storeConfig.clarenHubUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              Website by ClarenHub ↗
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
