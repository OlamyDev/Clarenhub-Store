/**
 * ============================================================================
 *  STORE CONFIGURATION — EDIT THIS FILE TO REBRAND FOR ANY PROSPECT
 * ============================================================================
 *  ClarenHub: swap the name, tagline, colours, WhatsApp number, contact details,
 *  delivery zones and payment keys here. Everything else in the site reads
 *  from this single source of truth.
 */

export type DeliveryZone = {
  id: string;
  label: string;
  shortLabel: string;
  fee: number;
  eta: string;
};

export type BrandPalette = {
  accent: string;
  accentDark: string;
  accentSoft: string;
  ink: string;
  background: string;
};

export const storeConfig = {
  // Brand identity
  name: "Clarenhub Store",
  monogram: "LA",
  tagline: "Modern Nigerian fashion & lifestyle",
  established: "2021",
  city: "Lagos, Nigeria",
  announcement:
    "Free Lagos delivery on orders over ₦100,000. Nationwide shipping across Nigeria.",

  // Replace with the client's real contact details before going live
  whatsapp: "2348012345678", // International format, no "+" or spaces (DEMO NUMBER)
  phone: "+234 801 234 5678",
  email: "hello@luxeavenue.ng",
  address: "14 Admiralty Way, Lekki Phase 1, Lagos",
  hours: "Mon – Sat: 9:00 AM – 7:00 PM WAT",
  instagram: "https://www.instagram.com/luxeavenue.ng/",
  tiktok: "https://www.tiktok.com/@luxeavenue.ng",

  // Replace with live keys from Paystack / Flutterwave when the client is ready
  payments: {
    paystackPublicKey: "pk_test_REPLACE_WITH_YOUR_PAYSTACK_PUBLIC_KEY",
    flutterwavePublicKey: "FLWPUBK_TEST-REPLACE_WITH_YOUR_FLUTTERWAVE_KEY",
    paystackEnabled: true,
    flutterwaveEnabled: true,
    payOnDeliveryEnabled: true,
    bankDetails: {
      bank: "Access Bank",
      accountName: "Clarenhub Store",
      accountNumber: "0123456789",
    },
  },

  // Delivery zones & fees (NGN)
  freeShippingThreshold: 100000,
  deliveryZones: [
    {
      id: "lagos-island",
      label: "Lagos Island (Lekki, Ikoyi, VI, Marina)",
      shortLabel: "Lagos Island",
      fee: 3000,
      eta: "Same-day if ordered before 2pm, otherwise next day",
    },
    {
      id: "lagos-mainland",
      label: "Lagos Mainland (Ikeja, Yaba, Surulere, Ajah, Ikorodu)",
      shortLabel: "Lagos Mainland",
      fee: 4500,
      eta: "1 – 2 business days",
    },
    {
      id: "nationwide",
      label: "Nationwide (Abuja, Port Harcourt, Ibadan & all other states)",
      shortLabel: "Nationwide",
      fee: 6500,
      eta: "2 – 5 business days via reputable courier",
    },
    {
      id: "pickup",
      label: "Lekki Showroom Pickup",
      shortLabel: "Showroom Pickup",
      fee: 0,
      eta: "Ready within 2 hours during business hours",
    },
  ] satisfies DeliveryZone[],

  // Working demo promo codes
  promoCodes: {
    LUXE10: 10,
    WELCOME15: 15,
  } as Record<string, number>,

  // Easily editable theme colours (also adjustable live in Admin → Settings)
  palette: {
    accent: "#086658",
    accentDark: "#0B3A32",
    accentSoft: "#E8F1EE",
    ink: "#121614",
    background: "#FFFFFF",
  } satisfies BrandPalette,

  // Show the subtle ClarenHub credit in the footer (set false for client launch)
  showClarenHubCredit: true,
  clarenHubUrl: "https://clarenhub.com",
} as const;

export type StoreConfig = typeof storeConfig;
