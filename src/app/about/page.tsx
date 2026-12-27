import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { storeConfig } from "@/config/store";
import { supportWhatsappUrl } from "@/lib/format";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind Clarenhub Store — a Lagos fashion and lifestyle store built for the way Nigeria shops, with same-day delivery and WhatsApp concierge service.",
};

export default function AboutPage() {
  return (
    <>
      <section className="phero edge">
        <p className="crumb">Home / About</p>
        <p className="kicker">Our story · Est. {storeConfig.established}</p>
        <h1>Born in Lagos.<br />Made for Nigeria.</h1>
        <p className="lead">
          {storeConfig.name} started with a simple frustration: finding well-made clothes and skincare online in Nigeria shouldn&apos;t feel like a gamble.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className="btn">Shop the collection <span aria-hidden="true">↗</span></Link>
          <a href={supportWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Talk to us
          </a>
        </div>
      </section>

      <section className="edge relative min-h-[420px] overflow-hidden rounded-[6px] sm:min-h-[560px]">
        <Image src="/images/store-interior.jpg" alt="Clarenhub Store studio in Lagos" fill priority sizes="100vw" className="object-cover" />
      </section>

      <section className="band edge">
        <Reveal>
          <p className="kicker">What we believe</p>
          <p className="text-[clamp(32px,4.6vw,74px)] font-semibold leading-[1.05] tracking-[-0.045em] max-w-[22ch]">
            Good style shouldn&apos;t come with guesswork.
          </p>
        </Reveal>
        <div className="ml-auto mt-14 grid max-w-[900px] gap-8 text-[16px] leading-relaxed text-[var(--muted)] sm:grid-cols-2 sm:gap-12">
          <p>
            Every piece is sourced, photographed on real people and checked before it leaves our Lekki studio. We show honest Naira prices, real stock counts and clear delivery timelines.
          </p>
          <p>
            Whether you&apos;re in Lekki, Ikeja, Abuja or Port Harcourt, you should know exactly what you&apos;re buying and when it&apos;s arriving. That&apos;s the whole idea.
          </p>
        </div>
      </section>

      <section className="band edge paper">
        <p className="kicker">How we work</p>
        <h2 className="heading-md">The Clarenhub Store standard.</h2>
        <div className="mt-12 grid gap-8 border-t border-[var(--ink)] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Curated, not crowded", text: "We choose quality over quantity — pieces that flatter, last and work hard in your wardrobe." },
            { title: "Delivery that shows up", text: "Same-day dispatch to Lagos Island, reliable nationwide couriers and a clear fee before you pay." },
            { title: "Human support", text: "No bots, no ticket numbers. WhatsApp a real person who knows the fit, the fabric and the stock." },
            { title: "Fair exchanges", text: "7-day size swaps, transparent fees and quick resolutions if anything isn't right." },
          ].map((v, i) => (
            <div key={v.title} className="pt-6">
              <span className="text-[14px] text-[var(--muted)]">0{i + 1}</span>
              <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.03em] leading-tight">{v.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted)]">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band edge">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="media relative aspect-[3/4]">
              <Image src="/images/lookbook-4.jpg" alt="Clarenhub Store styled look" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" />
            </div>
            <div className="media relative mt-10 aspect-[3/4] sm:mt-16">
              <Image src="/images/lookbook-5.jpg" alt="Clarenhub Store curated pieces" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" />
            </div>
          </div>
          <div>
            <p className="kicker">Visit us in Lagos</p>
            <h2 className="heading-md">A studio with a personal touch.</h2>
            <p className="lead mt-6">
              Our Lekki Phase 1 studio is where every order is packed, every fit is checked and every customer is welcome to try pieces on in person.
            </p>
            <div className="mt-8 space-y-2 border-y border-[var(--border)] py-6 text-[16px]">
              <p><span className="text-[var(--muted)]">Address:</span> {storeConfig.address}</p>
              <p><span className="text-[var(--muted)]">Hours:</span> {storeConfig.hours}</p>
              <p><span className="text-[var(--muted)]">WhatsApp:</span> {storeConfig.phone}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={supportWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                Book a styling chat
              </a>
              <Link href="/contact" className="btn btn-outline">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
