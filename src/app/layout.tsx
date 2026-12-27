import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { QuickViewModal } from "@/components/QuickViewModal";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Toast } from "@/components/Toast";
import { storeConfig } from "@/config/store";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luxeavenue.ng"),
  title: {
    default: `${storeConfig.name} | ${storeConfig.tagline}`,
    template: `%s | ${storeConfig.name}`,
  },
  description:
    "Shop curated Nigerian fashion, blazers, shirts, gym wear, trousers, skincare, bags and accessories at Clarenhub Store. Same-day Lagos delivery, nationwide shipping, Paystack & Flutterwave payments, and WhatsApp ordering.",
  keywords: [
    "Nigerian online store",
    "Lagos fashion boutique",
    "blazers in Lagos",
    "gym wear Nigeria",
    "two piece outfits Nigeria",
    "skincare Lagos",
    "Naira online shopping",
    "Paystack store",
    "Clarenhub Store",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: storeConfig.name,
    title: `${storeConfig.name} — Modern Nigerian Fashion & Lifestyle`,
    description:
      "Elevated everyday style, delivered across Nigeria. Shop fashion, beauty, bags and accessories with Lagos same-day delivery and WhatsApp support.",
    images: ["/images/hero-alt.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${storeConfig.name} — Modern Nigerian Fashion & Lifestyle`,
    description: "Curated fashion, beauty and lifestyle essentials. Delivered nationwide.",
    images: ["/images/hero-alt.jpg"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: storeConfig.name,
  description: storeConfig.tagline,
  telephone: storeConfig.phone,
  email: storeConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: storeConfig.address,
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: [storeConfig.instagram, storeConfig.tiktok],
  priceRange: "₦₦",
  currenciesAccepted: "NGN",
  paymentAccepted: "Paystack, Flutterwave, Bank Transfer, Pay on Delivery",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NG" className={interTight.variable}>
      <body className="min-h-screen pb-16 lg:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StoreProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <MobileBottomNav />
          <WhatsAppFloat />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
