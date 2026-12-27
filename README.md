# Clarenhub Store — ClarenHub E-Commerce Website Template

A modern, responsive Next.js storefront built by **ClarenHub** to pitch website development to Nigerian Instagram vendors. It ships with realistic Nigerian fashion & lifestyle demo content ("Clarenhub Store"), Naira pricing, WhatsApp ordering, Lagos/nationwide delivery zones, Paystack & Flutterwave placeholders, and a working owner dashboard.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For a production build: `npm run build && npm run start`.

## Rebranding for a prospect (5 minutes)

1. **`src/config/store.ts`** — single source of truth for business name, monogram, tagline, WhatsApp number, phone, email, address, hours, Instagram/TikTok, accent colours, delivery zones/fees, free-shipping threshold, promo codes, Paystack/Flutterwave keys, and the ClarenHub footer credit (`showClarenHubCredit: false` for client launch).
2. **`src/data/products.ts`** and **`src/data/categories.ts`** — replace product names, descriptions, Naira prices, stock, galleries and categories. All images live locally in `public/images` (replace files with the client's own photos).
3. **`src/data/content.ts`** — testimonials, FAQs, shipping/returns sections and demo orders.
4. **`/admin` → Brand Settings** — preview name and accent-colour changes live in the browser without touching code (saved in `localStorage`; use **Reset Everything** to restore demo data).

> Demo WhatsApp number (`2348012345678`), bank details and payment keys are placeholders. Checkout transparently labels Paystack/Flutterwave as demo integrations until real keys are added.

## Pages & features

- `/` — Editorial hero, category grid (13 categories), featured products tabs, promo code banner, lookbook, testimonials, FAQs
- `/shop` — Category, price, size, search and sort filters (mobile filter drawer)
- `/product/[slug]` — Image gallery + lightbox, colour/size selection, quantity, related products, Product JSON-LD
- `/cart`, `/checkout`, `/order-confirmation` — Persistent cart, promo codes (`LUXE10`, `WELCOME15`), delivery-zone pricing, order placement, WhatsApp order confirmation
- `/wishlist`, `/about`, `/contact`, `/faq`, `/shipping-returns`
- `/admin` — Overview analytics, product CRUD, order status updates, inventory restocking, customer directory, live white-label branding
- `sitemap.ts`, `robots.ts`, `not-found.tsx`, OpenGraph metadata

## Categories covered

Blazers & Tailoring, Shirts & Tops, Trousers & Bottoms, Gym Wear & Activewear, Two-Piece & Sets, Dresses & Gowns, Thrift & Curated Pre-Loved, Skincare & Beauty, Hair & Fragrance, Bags & Luggage, Jewellery & Accessories, Shoes & Leather Goods, Home & Essentials.

Built with Next.js 15, React 19, TypeScript, Tailwind CSS 4 and `lucide-react`.
