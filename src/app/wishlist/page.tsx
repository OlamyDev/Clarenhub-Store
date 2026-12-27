"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { products, wishlist } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="edge py-10 sm:py-14">
      <p className="kicker">Saved for later</p>
      <h1 className="heading-lg">Your wishlist.</h1>
      <p className="lead mt-5">
        {saved.length} {saved.length === 1 ? "piece" : "pieces"} you have your eye on.
      </p>

      {saved.length === 0 ? (
        <div className="empty mt-10 flex flex-col items-center">
          <Heart className="h-8 w-8 text-[var(--accent)]" strokeWidth={1.5} />
          <h2 className="heading-sm mt-6">No favourites saved yet</h2>
          <p className="mt-3 max-w-md text-[16px] text-[var(--muted)]">
            Tap the heart on any product to keep it here while you decide.
          </p>
          <Link href="/shop" className="btn mt-7">Explore the collection <span aria-hidden="true">↗</span></Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {saved.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
