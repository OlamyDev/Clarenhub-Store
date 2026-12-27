"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { storeConfig } from "@/config/store";
import { demoOrders } from "@/data/content";
import { initialProducts } from "@/data/products";
import { formatNaira } from "@/lib/format";
import type {
  Branding,
  CartItem,
  Order,
  OrderStatus,
  Product,
} from "@/lib/types";

const STORAGE_KEY = "luxe-avenue-store-v1";

type PersistedState = {
  cart: CartItem[];
  wishlist: string[];
  products: Product[];
  orders: Order[];
  promoCode: string | null;
  deliveryZoneId: string;
  branding: Branding;
};

const defaultBranding: Branding = {
  name: storeConfig.name,
  whatsapp: storeConfig.whatsapp,
  announcement: storeConfig.announcement,
  accent: storeConfig.palette.accent,
  accentDark: storeConfig.palette.accentDark,
};

type StoreContextValue = {
  hydrated: boolean;
  products: Product[];
  orders: Order[];
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  discount: number;
  promoCode: string | null;
  deliveryZoneId: string;
  branding: Branding;
  cartOpen: boolean;
  searchOpen: boolean;
  quickView: Product | null;
  toast: string | null;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickView: (product: Product | null) => void;
  setDeliveryZoneId: (id: string) => void;
  showToast: (msg: string) => void;
  addToCart: (
    product: Product,
    options?: { size?: string; color?: string; qty?: number; openDrawer?: boolean }
  ) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  placeOrder: (
    customer: Omit<Order["customer"], "zoneLabel">,
    paymentMethod: string,
    paymentStatus: Order["paymentStatus"]
  ) => Order;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  restockProduct: (id: string, amount?: number) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  updateBranding: (partial: Partial<Branding>) => void;
  resetDemoData: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function loadState(): PersistedState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(demoOrders);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [deliveryZoneId, setDeliveryZoneId] = useState<string>(
    storeConfig.deliveryZones[0].id
  );
  const [branding, setBranding] = useState<Branding>(defaultBranding);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Hydrate from localStorage once on mount
  useEffect(() => {
    const saved = loadState();
    if (saved) {
      if (Array.isArray(saved.cart)) setCart(saved.cart);
      if (Array.isArray(saved.wishlist)) setWishlist(saved.wishlist);
      if (Array.isArray(saved.products) && saved.products.length)
        setProducts(saved.products);
      if (Array.isArray(saved.orders) && saved.orders.length)
        setOrders(saved.orders);
      if (saved.promoCode) setPromoCode(saved.promoCode);
      if (saved.deliveryZoneId) setDeliveryZoneId(saved.deliveryZoneId);
      if (saved.branding) setBranding({ ...defaultBranding, ...saved.branding });
    }
    setHydrated(true);
  }, []);

  // Persist changes after hydration
  useEffect(() => {
    if (!hydrated) return;
    const state: PersistedState = {
      cart,
      wishlist,
      products,
      orders,
      promoCode,
      deliveryZoneId,
      branding,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage full or unavailable — ignore
    }
  }, [hydrated, cart, wishlist, products, orders, promoCode, deliveryZoneId, branding]);

  // Apply live brand colour overrides
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", branding.accent);
    root.style.setProperty("--accent-dark", branding.accentDark);
  }, [branding.accent, branding.accentDark]);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Lock body scroll when overlays are open
  useEffect(() => {
    const locked = cartOpen || searchOpen || !!quickView;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, searchOpen, quickView]);

  // Escape key closes overlays
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setSearchOpen(false);
        setQuickView(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showToast = useCallback((msg: string) => setToast(msg), []);

  const addToCart = useCallback(
    (
      product: Product,
      options?: { size?: string; color?: string; qty?: number; openDrawer?: boolean }
    ) => {
      const size = options?.size ?? product.sizes[0] ?? "One Size";
      const color = options?.color ?? product.colors[0]?.name ?? "Default";
      const qty = options?.qty ?? 1;
      const key = `${product.id}-${size}-${color}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: Math.min(item.qty + qty, product.stock || 99) } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size,
            color,
            qty,
          },
        ];
      });
      showToast(`${product.name} added to your bag`);
      if (options?.openDrawer !== false) setCartOpen(true);
    },
    [showToast]
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
    showToast("Item removed from bag");
  }, [showToast]);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? "Removed from wishlist" : "Saved to your wishlist");
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const applyPromo = useCallback(
    (code: string) => {
      const clean = code.trim().toUpperCase();
      const pct = (storeConfig.promoCodes as Record<string, number>)[clean];
      if (!pct) {
        return { ok: false, message: "That code isn't valid. Try LUXE10 or WELCOME15." };
      }
      setPromoCode(clean);
      showToast(`${clean} applied — ${pct}% off your order`);
      return { ok: true, message: `${pct}% discount applied!` };
    },
    [showToast]
  );

  const removePromo = useCallback(() => {
    setPromoCode(null);
    showToast("Promo code removed");
  }, [showToast]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const discount = useMemo(() => {
    const pct = promoCode ? (storeConfig.promoCodes as Record<string, number>)[promoCode] ?? 0 : 0;
    return Math.round((subtotal * pct) / 100);
  }, [subtotal, promoCode]);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart]);

  const placeOrder = useCallback(
    (
      customer: Omit<Order["customer"], "zoneLabel">,
      paymentMethod: string,
      paymentStatus: Order["paymentStatus"]
    ): Order => {
      const zone =
        storeConfig.deliveryZones.find((z) => z.id === customer.zoneId) ??
        storeConfig.deliveryZones[0];
      const freeLagos =
        zone.id.startsWith("lagos") &&
        subtotal - discount >= storeConfig.freeShippingThreshold;
      const deliveryFee = freeLagos ? 0 : zone.fee;
      const order: Order = {
        id: `LA-${new Date().getFullYear().toString().slice(-2)}${String(
          new Date().getMonth() + 1
        ).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 8999)}`,
        createdAt: new Date().toISOString(),
        customer: { ...customer, zoneLabel: zone.shortLabel },
        items: cart,
        subtotal,
        discount,
        promoCode: promoCode ?? undefined,
        deliveryFee,
        total: subtotal - discount + deliveryFee,
        paymentMethod,
        paymentStatus,
        status: "Pending",
      };
      setOrders((prev) => [order, ...prev]);
      clearCart();
      showToast(`Order ${order.id} placed successfully`);
      return order;
    },
    [cart, subtotal, discount, promoCode, clearCart, showToast]
  );

  const addProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => [product, ...prev]);
      showToast(`${product.name} added to catalogue`);
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
      showToast(`${product.name} updated`);
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast("Product deleted");
    },
    [showToast]
  );

  const restockProduct = useCallback(
    (id: string, amount = 10) => {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, stock: p.stock + amount } : p))
      );
      showToast(`Restocked +${amount} units`);
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (id: string, status: OrderStatus) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
      showToast(`Order ${id} marked ${status}`);
    },
    [showToast]
  );

  const updateBranding = useCallback(
    (partial: Partial<Branding>) => {
      setBranding((prev) => ({ ...prev, ...partial }));
      showToast("Brand settings saved");
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setProducts(initialProducts);
    setOrders(demoOrders);
    setBranding(defaultBranding);
    setCart([]);
    setWishlist([]);
    setPromoCode(null);
    showToast("Demo data reset");
  }, [showToast]);

  const value: StoreContextValue = {
    hydrated,
    products,
    orders,
    cart,
    wishlist,
    cartCount,
    subtotal,
    discount,
    promoCode,
    deliveryZoneId,
    branding,
    cartOpen,
    searchOpen,
    quickView,
    toast,
    setCartOpen,
    setSearchOpen,
    setQuickView,
    setDeliveryZoneId,
    showToast,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    applyPromo,
    removePromo,
    placeOrder,
    addProduct,
    updateProduct,
    deleteProduct,
    restockProduct,
    updateOrderStatus,
    updateBranding,
    resetDemoData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export function deliveryFeeFor(subtotalAfterDiscount: number, zoneId: string): number {
  const zone =
    storeConfig.deliveryZones.find((z) => z.id === zoneId) ??
    storeConfig.deliveryZones[0];
  if (
    zone.id.startsWith("lagos") &&
    subtotalAfterDiscount >= storeConfig.freeShippingThreshold
  ) {
    return 0;
  }
  return zone.fee;
}

export function cartMessage(cart: CartItem[], total?: number): string {
  const lines = cart.map(
    (i) => `• ${i.name} (${i.size} / ${i.color}) × ${i.qty} — ${formatNaira(i.price * i.qty)}`
  );
  return [
    `Hello ${defaultBranding.name}! I'd like to order the following:`,
    "",
    ...lines,
    "",
    ...(total ? [`Estimated total: ${formatNaira(total)}`] : []),
    "Please confirm availability and delivery.",
  ].join("\n");
}
