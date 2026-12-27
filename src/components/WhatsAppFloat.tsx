"use client";

import { MessageCircle } from "lucide-react";
import { supportWhatsappUrl } from "@/lib/format";

export function WhatsAppFloat() {
  return (
    <a
      href={supportWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 text-[14px] font-medium text-white transition hover:bg-[var(--accent-dark)] lg:bottom-6 lg:right-6"
    >
      <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.8} />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
