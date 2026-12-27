"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/content";

export function FaqAccordion({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const items = limit ? faqs.slice(0, limit) : faqs;

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((faq, idx) => {
        const isOpen = open === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-5 py-6 text-left transition-colors hover:text-[var(--accent)]"
            >
              <span className="text-[clamp(19px,2vw,26px)] font-semibold leading-[1.2] tracking-[-0.03em]">
                {faq.question}
              </span>
              <Plus
                className={`h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              />
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl text-[16px] leading-relaxed text-[var(--muted)]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
