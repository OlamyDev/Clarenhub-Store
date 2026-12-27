export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string; // category slug
  price: number;
  compareAtPrice?: number;
  description: string;
  details: string[];
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number;
  badge?: "Bestseller" | "New" | "Sale" | "Limited" | "Thrift Find";
  rating: number;
  reviewCount: number;
  featured?: boolean;
  newArrival?: boolean;
  createdAt: string;
};

export type Category = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  group: "Fashion" | "Beauty" | "Accessories" | "Lifestyle";
};

export type CartItem = {
  key: string; // productId + size + color
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  qty: number;
};

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Dispatched"
  | "Delivered"
  | "Cancelled";

export type Order = {
  id: string;
  createdAt: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zoneId: string;
    zoneLabel: string;
    note?: string;
  };
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  deliveryFee: number;
  total: number;
  paymentMethod: string;
  paymentStatus: "Awaiting payment" | "Paid (Demo)" | "Pay on Delivery" | "WhatsApp Confirmation";
  status: OrderStatus;
};

export type Branding = {
  name: string;
  whatsapp: string;
  announcement: string;
  accent: string;
  accentDark: string;
};
