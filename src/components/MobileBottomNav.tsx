"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageCircle, Search, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { supportWhatsappUrl } from "@/lib/format";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, setCartOpen, setSearchOpen } = useStore();
  const active = (href: string) => pathname === href;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[var(--border)] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      aria-label="Mobile quick navigation"
    >
      <Link href="/" className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] ${active("/") ? "text-[var(--accent)]" : "text-[var(--muted)]"}`}>
        <Home className="h-[18px] w-[18px]" strokeWidth={1.8} /> Home
      </Link>
      <Link href="/shop" className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] ${pathname.startsWith("/shop") ? "text-[var(--accent)]" : "text-[var(--muted)]"}`}>
        <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.8} /> Shop
      </Link>
      <button type="button" onClick={() => setSearchOpen(true)} className="flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] text-[var(--muted)]">
        <Search className="h-[18px] w-[18px]" strokeWidth={1.8} /> Search
      </button>
      <button type="button" onClick={() => setCartOpen(true)} className="relative flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] text-[var(--muted)]">
        <span className="relative">
          <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.8} />
          {cartCount > 0 && <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold text-white">{cartCount}</span>}
        </span>
        Bag
      </button>
      <a href={supportWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] text-[var(--muted)]">
        <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.8} /> Chat
      </a>
    </nav>
  );
}
