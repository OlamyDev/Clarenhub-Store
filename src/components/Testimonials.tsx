"use client";

import { testimonials } from "@/data/content";
import { Reveal } from "@/components/Reveal";

export function Testimonials() {
  return (
    <section className="band edge">
      <Reveal>
        <div className="shead">
          <div>
            <p className="kicker">From our customers</p>
            <h2 className="heading-lg">What people say.</h2>
          </div>
          <p className="lead max-w-sm">
            From Lekki to Abuja and Port Harcourt — notes from people who actually ordered.
          </p>
        </div>
      </Reveal>

      <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:pb-0">
        {testimonials.slice(0, 6).map((t, i) => (
          <article
            key={t.name}
            className={`flex w-[82vw] max-w-[360px] shrink-0 snap-start flex-col justify-between border-t border-[var(--ink)] pt-6 lg:w-auto lg:max-w-none ${
              i >= 3 ? "lg:hidden" : ""
            }`}
          >
            <p className="text-[clamp(18px,1.5vw,21px)] font-medium leading-[1.45] tracking-[-0.02em] text-[var(--ink)]">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-8 flex items-center gap-3 text-[14px] text-[var(--muted)]">
              <span className="font-semibold text-[var(--ink)]">{t.name}</span>
              <span>·</span>
              <span>{t.location}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
