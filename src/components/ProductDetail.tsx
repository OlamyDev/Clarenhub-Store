"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { categories, getCategory } from "@/data/categories";
import { testimonials } from "@/data/content";
import { useStore } from "@/context/StoreContext";
import { discountPercent, formatNaira, whatsappUrl } from "@/lib/format";
import { ProductCard } from "./ProductCard";
import { StarRating } from "./StarRating";

export function ProductDetail({ slug }: { slug: string }) {
  const { products, addToCart, toggleWishlist, wishlist } = useStore();
  const product = products.find((p) => p.slug === slug);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [openInfo, setOpenInfo] = useState<string | null>("details");

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="heading-lg">We couldn&apos;t find that piece</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          It may have sold out or moved. Explore the rest of our collection instead.
        </p>
        <Link href="/shop" className="btn btn-primary mt-7">
          Back to Shop
        </Link>
      </div>
    );
  }

  const cat = getCategory(product.category);
  const activeSize = size || product.sizes[0];
  const activeColor = color || product.colors[0]?.name || "Default";
  const saved = wishlist.includes(product.id);
  const off = discountPercent(product.price, product.compareAtPrice);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .concat(products.filter((p) => p.category !== product.category && p.featured))
    .slice(0, 4);

  const waMessage = `Hello! I'd like to order ${product.name}\nSize: ${activeSize}\nColour: ${activeColor}\nQuantity: ${qty}\nPrice: ${formatNaira(product.price * qty)}\nPlease confirm availability and delivery to my location.`;

  const infoBlocks = [
    {
      id: "details",
      title: "Product Details & Care",
      content: (
        <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--muted)]">
          {product.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "delivery",
      title: "Delivery in Nigeria",
      content: (
        <p className="text-sm leading-relaxed text-[var(--muted)]">
          Same-day dispatch to Lagos Island (Lekki, Ikoyi, VI, Marina) for orders before 2pm — ₦3,000. Lagos Mainland: 1–2 business days — ₦4,500. Nationwide (Abuja, Port Harcourt, Ibadan &amp; all states): 2–5 business days — ₦6,500. <strong className="text-[var(--ink)]">Free Lagos delivery on orders over ₦100,000.</strong>{" "}
          <Link href="/shipping-returns" className="underline underline-offset-4 hover:text-[var(--ink)]">
            Full delivery info
          </Link>
        </p>
      ),
    },
    {
      id: "returns",
      title: "Returns & Exchanges",
      content: (
        <p className="text-sm leading-relaxed text-[var(--muted)]">
          Not the right fit? Request an exchange within 7 days of delivery as long as the item is unworn with tags attached. Opened skincare, fragrance and one-of-one thrift finds are non-returnable unless faulty.{" "}
          <Link href="/shipping-returns" className="underline underline-offset-4 hover:text-[var(--ink)]">
            Read our policy
          </Link>
        </p>
      ),
    },
  ];

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-[var(--border)] bg-[var(--surface)]">
        <nav className="mx-auto flex max-w-[1440px] items-center gap-1.5 px-4 py-3.5 text-xs text-[var(--muted)] sm:px-6 lg:px-10" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/shop" className="hover:text-[var(--ink)]">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          {cat && (
            <>
              <Link href={`/shop?category=${cat.slug}`} className="hover:text-[var(--ink)]">
                {cat.shortName}
              </Link>
              <ChevronRight className="h-3 w-3" />
            </>
          )}
          <span className="truncate font-medium text-[var(--ink)]">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-[var(--paper)]">
            <button
              type="button"
              onClick={() => setLightbox(true)}
              aria-label="Enlarge product image"
              className="absolute inset-0 z-10 cursor-zoom-in"
            >
              <Image
                src={product.images[imgIdx] ?? product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </button>
            {off > 0 && (
              <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-full bg-white/95 px-3 py-1 text-[13px] font-medium text-[var(--ink)]">
                −{off}%
              </span>
            )}
            {product.badge && (
              <span className="pointer-events-none absolute left-4 top-14 z-20 rounded-full bg-[var(--ink)] px-3 py-1 text-[12px] font-medium text-white">
                {product.badge}
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`relative aspect-[4/5] w-20 overflow-hidden border-2 transition sm:w-24 ${
                    i === imgIdx ? "border-[var(--accent)]" : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          {cat && (
            <Link
              href={`/shop?category=${cat.slug}`}
              className="kicker mb-3 hover:text-[var(--ink)]"
            >
              {cat.name}
            </Link>
          )}
          <h1 className="heading-md">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <StarRating rating={product.rating} size={14} showValue count={product.reviewCount} />
            <span className="text-xs text-[var(--muted)]">•</span>
            <span
              className={`text-xs font-medium ${
                product.stock <= 5 ? "text-[#9C3B3B]" : "text-[#2F6B4F]"
              }`}
            >
              {product.stock > 0
                ? product.stock <= 5
                  ? `Only ${product.stock} left in stock`
                  : "In stock — ready to dispatch"
                : "Currently sold out"}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-[clamp(28px,3vw,38px)] font-bold tracking-[-0.04em]">
              {formatNaira(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-base text-[var(--muted)] line-through">
                {formatNaira(product.compareAtPrice)}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Price in Nigerian Naira (₦) · VAT included
          </p>

          <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">
            {product.description}
          </p>

          {/* Colour */}
          <div className="mt-7">
            <p className="field-label">Colour: <span className="text-[var(--ink)]">{activeColor}</span></p>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  aria-label={`Select colour ${c.name}`}
                  onClick={() => setColor(c.name)}
                  className={`h-8 w-8 rounded-full border-2 transition ${
                    activeColor === c.name
                      ? "border-[var(--ink)] ring-2 ring-[var(--accent-soft)] ring-offset-2"
                      : "border-black/10"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="field-label">Select Size</p>
              <a
                href={whatsappUrl(`Hello! Could you help me pick the right size for ${product.name}?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--accent-dark)] underline underline-offset-4"
              >
                Need sizing help?
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-w-[48px] border px-3.5 py-2.5 text-xs font-medium transition ${
                    activeSize === s
                      ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                      : "border-[var(--border)] hover:border-[var(--ink)]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-[var(--border)]">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-3.5 py-3.5 hover:bg-[var(--bg)]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-semibold">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty(Math.min(product.stock || 1, qty + 1))}
                className="px-3.5 py-3.5 hover:bg-[var(--bg)]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() => addToCart(product, { size: activeSize, color: activeColor, qty })}
              className="btn btn-primary flex-1 sm:min-w-[200px]"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag
            </button>
            <button
              type="button"
              aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
              onClick={() => toggleWishlist(product.id)}
              className={`flex h-[46px] w-[46px] items-center justify-center border transition ${
                saved ? "border-[#B34B4B] bg-[#FDF2F2]" : "border-[var(--border)] hover:border-[var(--ink)]"
              }`}
            >
              <Heart className={`h-4 w-4 ${saved ? "fill-[#B34B4B] text-[#B34B4B]" : ""}`} />
            </button>
          </div>

          <a
            href={whatsappUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-3 w-full"
          >
            <MessageCircle className="h-4 w-4" />
            Order This on WhatsApp
          </a>

          {/* Trust row */}
          <div className="mt-6 grid grid-cols-3 gap-2 border-y border-[var(--border)] py-5 text-center">
            {[
              { icon: Truck, label: "Lagos Same-Day" },
              { icon: ShieldCheck, label: "Secure Checkout" },
              { icon: RotateCcw, label: "7-Day Exchanges" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-1.5 text-[13px] text-[var(--muted)]">
                <Icon className="h-4 w-4 text-[var(--accent-dark)]" />
                {label}
              </div>
            ))}
          </div>

          {/* Accordions */}
          <div className="mt-6 divide-y divide-[var(--border)]">
            {infoBlocks.map((block) => (
              <div key={block.id}>
                <button
                  type="button"
                  onClick={() => setOpenInfo(openInfo === block.id ? null : block.id)}
                  aria-expanded={openInfo === block.id}
                  className="flex w-full items-center justify-between py-4 text-left text-[20px] font-semibold tracking-[-0.03em]"
                >
                  {block.title}
                  <Plus
                    className={`h-4 w-4 text-[var(--accent-dark)] transition-transform ${
                      openInfo === block.id ? "rotate-45" : ""
                    }`}
                  />
                </button>
                {openInfo === block.id && <div className="pb-4">{block.content}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="band edge paper">
        <div className="shead">
          <div>
            <p className="kicker">Customer notes</p>
            <h2 className="heading-md">What buyers are saying.</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[clamp(36px,4vw,56px)] font-bold leading-none tracking-[-0.05em]">{product.rating.toFixed(1)}</span>
            <div>
              <StarRating rating={product.rating} size={14} />
              <p className="mt-1 text-[14px] text-[var(--muted)]">
                Based on {product.reviewCount} verified reviews
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t) => (
            <div key={t.name} className="border-t border-[var(--ink)] pt-5">
              <p className="text-[17px] font-medium leading-[1.45] tracking-[-0.02em]">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-5 text-[14px]">
                <strong className="font-semibold">{t.name}</strong>{" "}
                <span className="text-[var(--muted)]">· {t.location}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="band-tight edge">
        <div className="shead">
          <div>
            <p className="kicker">Complete the look</p>
            <h2 className="heading-md">You might also like.</h2>
          </div>
          <Link href="/shop" className="ulink">View all <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 md:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product image"
        >
          <button
            type="button"
            aria-label="Close enlarged image"
            onClick={() => setLightbox(false)}
            className="absolute right-5 top-5 text-white hover:text-[var(--accent)]"
          >
            <X className="h-7 w-7" />
          </button>
          <div className="relative h-[85vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={product.images[imgIdx] ?? product.images[0]}
              alt={product.name}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
          {product.images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2" onClick={(e) => e.stopPropagation()}>
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`h-12 w-10 overflow-hidden border-2 ${i === imgIdx ? "border-[var(--accent)]" : "border-white/40"}`}
                >
                  <Image src={img} alt="" width={40} height={48} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Category links strip */}
      <div className="border-t border-[var(--border)] py-6">
        <div className="edge flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-[var(--muted)]">
          <span className="font-semibold text-[var(--ink)]">Categories</span>
          {categories.slice(0, 8).map((c) => (
            <Link key={c.slug} href={`/shop?category=${c.slug}`} className="hover:text-[var(--accent)]">
              {c.shortName}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
