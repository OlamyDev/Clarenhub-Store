import { storeConfig } from "@/config/store";

const nairaFormatter = new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 0,
});

export function formatNaira(amount: number): string {
  return `₦${nairaFormatter.format(Math.round(amount))}`;
}

export function whatsappUrl(message: string, number?: string): string {
  const phone = (number ?? storeConfig.whatsapp).replace(/[^0-9]/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function supportWhatsappUrl(customMessage?: string): string {
  return whatsappUrl(
    customMessage ??
      `Hello ${storeConfig.name}! I'm browsing your online store and would love some assistance.`
  );
}

export function discountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
