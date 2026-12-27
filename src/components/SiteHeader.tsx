"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { supportWhatsappUrl } from "@/lib/format";

export function SiteHeader() {
  const pathname = usePathname();
  const { branding, cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [catOpen, setCatOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setCatOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: "/shop", label: "Shop" },
    { href: "/shop?sort=newest", label: "New in" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`relative border-b transition-shadow duration-300 ${
          scrolled
            ? "border-[var(--border)] shadow-[0_1px_0_var(--border)]"
            : "border-transparent"
        }`}
        style={{ background: "#fffffff2", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
        onMouseLeave={() => setCatOpen(false)}
      >
        <div className="edge flex h-[78px] items-center gap-6">
          <Link
            href="/"
            className="text-[26px] font-bold leading-none tracking-[-0.045em] transition-colors hover:text-[var(--accent)]"
            aria-label={`${branding.name} home`}
          >
            {branding.name}
          </Link>

          {/* Desktop nav */}
          <nav className="ml-auto hidden items-center gap-7 xl:flex" aria-label="Primary">
            <Link
              href="/shop"
              aria-current={pathname === "/shop" ? "page" : undefined}
              className="relative py-2 text-[15.5px] font-medium transition-colors hover:text-[var(--accent)]"
            >
              Shop
              <span className="absolute bottom-1 left-0 right-full h-px bg-current transition-[right] duration-300" />
            </Link>

            <div className="relative" onMouseEnter={() => setCatOpen(true)}>
              <button
                type="button"
                onClick={() => setCatOpen((v) => !v)}
                aria-expanded={catOpen}
                className={`relative flex items-center gap-1.5 py-2 text-[15.5px] font-medium transition-colors hover:text-[var(--accent)] ${
                  catOpen ? "text-[var(--accent)]" : ""
                }`}
              >
                Categories
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${catOpen ? "rotate-180" : ""}`}
                />
                <span className="absolute bottom-1 left-0 right-full h-px bg-current transition-[right] duration-300" />
              </button>

              {catOpen && (
                <div
                  className="animate-fade-in absolute left-1/2 top-[calc(100%+12px)] z-50 w-[min(90vw,410px)] -translate-x-1/2 rounded-[18px] bg-white p-2.5"
                  style={{ boxShadow: "0 30px 70px #12161424, 0 0 0 1px var(--border)" }}
                >
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/shop?category=${cat.slug}`}
                      onClick={() => setCatOpen(false)}
                      className="group grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3.5 rounded-xl p-2.5 transition-colors hover:bg-[var(--paper)]"
                    >
                      <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-[var(--accent-soft)] text-[14px] font-bold text-[var(--accent)]">
                        <Image src={cat.image} alt="" width={44} height={44} className="h-full w-full object-cover" />
                      </span>
                      <span>
                        <span className="block text-[15.5px] font-semibold leading-tight">{cat.name}</span>
                        <span className="block text-[13.5px] text-[var(--muted)]">{cat.group}</span>
                      </span>
                      <span className="text-[18px] text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/shop"
                    onClick={() => setCatOpen(false)}
                    className="mt-1 block border-t border-[var(--border)] px-2.5 pt-3 pb-1 text-[14px] font-medium text-[var(--accent)]"
                  >
                    View all 41 pieces →
                  </Link>
                </div>
              )}
            </div>

            <Link href="/shop?sort=newest" className="relative py-2 text-[15.5px] font-medium transition-colors hover:text-[var(--accent)]">
              New in
              <span className="absolute bottom-1 left-0 right-full h-px bg-current transition-[right] duration-300" />
            </Link>
            <Link href="/about" className="relative py-2 text-[15.5px] font-medium transition-colors hover:text-[var(--accent)]">
              About
              <span className="absolute bottom-1 left-0 right-full h-px bg-current transition-[right] duration-300" />
            </Link>
            <Link href="/contact" className="relative py-2 text-[15.5px] font-medium transition-colors hover:text-[var(--accent)]">
              Contact
              <span className="absolute bottom-1 left-0 right-full h-px bg-current transition-[right] duration-300" />
            </Link>
          </nav>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-1 xl:ml-0 xl:gap-2">
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[var(--paper)]"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.8} />
            </button>
            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlist.length})`}
              className="relative hidden h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[var(--paper)] sm:grid"
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.8} />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              aria-label={`Open shopping bag (${cartCount})`}
              onClick={() => setCartOpen(true)}
              className="relative grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[var(--paper)]"
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--ink)] px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <Link
              href="/shop"
              className="btn ml-1 hidden min-h-[44px] px-5 text-[15px] sm:inline-flex"
            >
              Shop now <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/admin"
              aria-label="Business dashboard"
              title="Business Dashboard"
              className="ml-1 hidden h-10 w-10 place-items-center rounded-full border border-[var(--border)] transition-colors hover:border-[var(--ink)] 2xl:grid"
            >
              <LayoutDashboard className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="ml-auto text-[15px] font-medium xl:hidden"
              aria-label="Open menu"
            >
              Menu
            </button>
          </div>
        </div>
      </div>

      {/* Mobile full-height menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[90] flex flex-col bg-white xl:hidden">
          <div className="edge flex h-[78px] shrink-0 items-center justify-between border-b border-[var(--border)]">
            <span className="text-[24px] font-bold tracking-[-0.045em]">{branding.name}</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="text-[15px] font-medium"
            >
              Close ✕
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-[var(--pad)] py-6">
            {[
              { href: "/", label: "Home" },
              { href: "/shop", label: "Shop all" },
              { href: "/shop?sort=newest", label: "New in" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
              { href: "/faq", label: "FAQs" },
              { href: "/shipping-returns", label: "Delivery & returns" },
              { href: `/wishlist`, label: `Wishlist (${wishlist.length})` },
              { href: "/admin", label: "Dashboard" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-[var(--border)] py-3 text-[32px] font-semibold leading-tight tracking-[-0.04em]"
              >
                {l.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              className="flex w-full items-center justify-between border-b border-[var(--border)] py-3 text-left text-[32px] font-semibold leading-tight tracking-[-0.04em]"
            >
              Categories
              <ChevronDown className={`h-6 w-6 transition-transform ${catOpen ? "rotate-180" : ""}`} />
            </button>
            {catOpen && (
              <div className="grid grid-cols-1 border-b border-[var(--border)] py-3">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop?category=${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-2.5 text-[16px] font-medium"
                  >
                    {cat.name}
                    <span className="text-[var(--accent)]">↗</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="edge flex gap-3 border-t border-[var(--border)] py-4">
            <a href={supportWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp flex-1">
              WhatsApp us
            </a>
            <button type="button" onClick={() => { setMobileOpen(false); setSearchOpen(true); }} className="btn btn-outline">
              Search
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
