"use client";

import { useStore } from "@/context/StoreContext";
import { supportWhatsappUrl } from "@/lib/format";

export function AnnouncementBar() {
  const { branding } = useStore();
  return (
    <div className="border-b border-[var(--border)] bg-[var(--paper)]">
      <div className="edge flex flex-wrap items-center justify-between gap-2 py-2.5 text-[14px] text-[var(--muted)]">
        <p>{branding.announcement}</p>
        <a href={supportWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="ulink text-[var(--ink)]">
          WhatsApp support ↗
        </a>
      </div>
    </div>
  );
}
