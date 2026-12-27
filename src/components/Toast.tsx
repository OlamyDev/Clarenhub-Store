"use client";

import { Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-in fixed bottom-24 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[var(--ink)] px-5 py-3 text-[14px] font-medium text-white shadow-xl lg:bottom-8"
    >
      <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--accent)]">
        <Check className="h-3 w-3" />
      </span>
      {toast}
    </div>
  );
}
