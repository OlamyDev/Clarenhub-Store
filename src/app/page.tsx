import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { storeConfig } from "@/config/store";
import { categories } from "@/data/categories";
import { supportWhatsappUrl } from "@/lib/format";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { Testimonials } from "@/components/Testimonials";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PromoCodeBanner } from "@/components/PromoCodeBanner";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const stripImages = [
  "/images/blazer-1.jpg", "/images/lookbook-2.jpg", "/images/dress-1.jpg",
  "/images/shirt-1.jpg", "/images/bag-2.jpg", "/images/trouser-1.jpg",
  "/images/lookbook-3.jpg", "/images/skincare-1.jpg", "/images/dress-2.jpg",
  "/images/shoes-1.jpg", "/images/lookbook-1.jpg", "/images/jewel-1.jpg",
];

const perks = [
  { icon: Truck, title: "Same-day Lagos delivery", text: "Order before 2pm and we dispatch the same day." },
  { icon: ShieldCheck, title: "Quality checked", text: "Every piece is inspected before it leaves our studio." },
  { icon: MessageCircle, title: "Real WhatsApp support", text: "A human replies with sizing, stock and delivery help." },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO (storefront) ────────────────────────────────────────── */}
      <section className="edge border-b border-[var(--border)] py-[clamp(32px,4vw,56px)]">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="max-w-[640px]">
            <p className="kicker reveal is-visible">Lagos fashion &amp; lifestyle store</p>
            <h1 className="text-[clamp(42px,5.8vw,92px)] font-bold leading-[0.94] tracking-[-0.05em] reveal is-visible" style={{ transitionDelay: "60ms" }}>
              Dressed for where you&apos;re going.
            </h1>
            <p className="lead mt-7 reveal is-visible" style={{ transitionDelay: "120ms" }}>
              {storeConfig.name} brings together blazers, shirts, gym wear, trousers, skincare and everyday essentials — sourced, checked and delivered across Nigeria.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 reveal is-visible" style={{ transitionDelay: "180ms" }}>
              <Link href="/shop" className="btn">
                Shop the collection <span aria-hidden="true">↗</span>
              </Link>
              <a
                href={supportWhatsappUrl(`Hello ${storeConfig.name}! Could you help me find something?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                WhatsApp us
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] text-[var(--muted)]">
              <span><strong className="text-[var(--ink)]">36</strong> states delivered</span>
              <span><strong className="text-[var(--ink)]">13</strong> categories</span>
              <span><strong className="text-[var(--ink)]">15 min</strong> avg. WhatsApp reply</span>
            </div>
          </div>

          <div className="relative">
            <div className="media relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]">
              <Image
                src="/images/hero-editorial.jpg"
                alt="Clarenhub Store collection styled in Lagos"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <Link
              href="/shop?category=blazers"
              className="card-lift absolute -bottom-4 left-4 flex items-center gap-3 rounded-[10px] border border-[var(--border)] bg-white/95 p-3 backdrop-blur sm:left-6 sm:-bottom-6"
            >
              <div className="relative h-16 w-14 overflow-hidden rounded-[6px] bg-[var(--paper)]">
                <Image src="/images/blazer-1.jpg" alt="Lekki Linen Blazer" fill sizes="56px" className="object-cover" />
              </div>
              <div>
                <p className="text-[13px] text-[var(--muted)]">Trending now</p>
                <p className="text-[15px] font-semibold tracking-[-0.02em]">Lekki Linen Blazer</p>
              </div>
              <span className="ml-2 grid h-9 w-9 place-items-center rounded-full bg-[var(--paper)] text-[var(--accent)]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* perks */}
        <div className="mt-14 grid gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <div className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <p.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[16px] font-semibold tracking-[-0.02em]">{p.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── SHOP BY CATEGORY (storefront grid) ───────────────────────── */}
      <section className="band edge">
        <Reveal>
          <div className="shead">
            <div>
              <p className="kicker">Shop by category</p>
              <h2 className="heading-lg">Find your next favourite.</h2>
            </div>
            <Link href="/shop" className="ulink">View all pieces <span aria-hidden="true">↗</span></Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.slice(0, 8).map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 4) * 60}>
              <Link href={`/shop?category=${cat.slug}`} className="group block">
                <div className="media relative aspect-[4/5] overflow-hidden rounded-[6px]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-[18px] font-semibold tracking-[-0.03em] text-white sm:text-[22px]">{cat.shortName}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-[13px] text-white/80">
                      Shop now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────────────────────────── */}
      <FeaturedProducts />

      {/* ── PROMO ────────────────────────────────────────────────────── */}
      <PromoCodeBanner />

      {/* ── NEW ARRIVALS STRIP (animated, store feel) ────────────────── */}
      <section className="border-y border-[var(--border)] py-12 sm:py-16">
        <div className="edge mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">Fresh from the studio</p>
            <h2 className="heading-md">New arrivals, daily Lagos dispatch.</h2>
          </div>
          <Link href="/shop?sort=newest" className="ulink">Shop new in <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="strip" aria-label="New arrivals">
          <div className="track">
            {[...stripImages, ...stripImages].map((src, i) => (
              <figure key={src + i}>
                <Image src={src} alt="Clarenhub Store piece" fill sizes="(max-width: 640px) 190px, 270px" className="object-cover" />
              </figure>
            ))}
          </div>
        </div>
        <p className="edge mt-5 text-[14px] text-[var(--muted)]">Hover to pause · tap any category to shop the look</p>
      </section>

      {/* ── EDITORIAL / BRAND STORY ──────────────────────────────────── */}
      <section className="band edge">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="media relative aspect-[3/4]">
                <Image src="/images/lookbook-2.jpg" alt="Clarenhub Store editorial look" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" />
              </div>
              <div className="media relative mt-10 aspect-[3/4] sm:mt-16">
                <Image src="/images/lookbook-3.jpg" alt="Clarenhub Store editorial look" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="kicker">Why Clarenhub Store</p>
            <h2 className="heading-md max-w-[14ch]">A store built for how Nigeria actually shops.</h2>
            <p className="lead mt-6">
              Real stock, clear Naira prices, Paystack and transfer options, and a WhatsApp line answered by people who know the fit. No &ldquo;DM for price&rdquo;, no guessing.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Photographed on real people, checked before packing",
                "Same-day Lagos dispatch, nationwide delivery",
                "WhatsApp styling help and honest size advice",
              ].map((t) => (
                <div key={t} className="flex items-start gap-3 border-b border-[var(--border)] pb-4 text-[16px]">
                  <span className="mt-0.5 text-[var(--accent)]">↗</span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn">Our story <span aria-hidden="true">↗</span></Link>
              <Link href="/shop?sort=popular" className="btn btn-outline">Shop bestsellers</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
      <Testimonials />

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="band-tight edge">
        <Reveal>
          <SectionHeading eyebrow="Good to know" title="Frequently asked questions" actionLabel="All FAQs" actionHref="/faq" />
        </Reveal>
        <div className="mt-10 max-w-[980px]">
          <FaqAccordion limit={5} />
        </div>
      </section>

      {/* ── CLOSING CTA ──────────────────────────────────────────────── */}
      <section className="edge border-t border-[var(--border)] py-[clamp(72px,9vw,130px)]">
        <Reveal>
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="kicker">Ready when you are</p>
              <h2 className="heading-lg max-w-[12ch]">Your next favourite piece is here.</h2>
              <p className="lead mt-5">Shop online or message us on WhatsApp — we’ll help you pick the right size and get it delivered.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/shop" className="btn">Shop now <span aria-hidden="true">↗</span></Link>
              <a href={supportWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Chat on WhatsApp</a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
