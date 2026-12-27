"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Package,
  Palette,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShoppingBag,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { formatDate, formatNaira, whatsappUrl } from "@/lib/format";
import type { Order, OrderStatus, Product } from "@/lib/types";

type Tab = "overview" | "products" | "orders" | "inventory" | "customers" | "settings";

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "orders", label: "Orders", icon: ClipboardList },
  { id: "inventory", label: "Inventory", icon: Boxes },
  { id: "customers", label: "Customers", icon: Users },
  { id: "settings", label: "Brand Settings", icon: Palette },
];

const STATUS_OPTIONS: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Dispatched",
  "Delivered",
  "Cancelled",
];

const statusStyles: Record<OrderStatus, string> = {
  Pending: "bg-[var(--paper)] text-[var(--ink)]",
  Confirmed: "bg-[var(--accent-soft)] text-[var(--accent-dark)]",
  Dispatched: "bg-[var(--accent-soft)] text-[var(--accent)]",
  Delivered: "bg-[var(--accent)] text-white",
  Cancelled: "bg-[var(--paper)] text-[var(--muted)] line-through",
};

const IMAGE_LIBRARY = [
  "/images/blazer-1.jpg",
  "/images/blazer-4.jpg",
  "/images/shirt-1.jpg",
  "/images/shirt-2.jpg",
  "/images/trouser-1.jpg",
  "/images/gym-1.jpg",
  "/images/dress-1.jpg",
  "/images/dress-2.jpg",
  "/images/lookbook-1.jpg",
  "/images/skincare-1.jpg",
  "/images/perfume-1.jpg",
  "/images/bag-2.jpg",
  "/images/jewel-1.jpg",
  "/images/shoes-1.jpg",
  "/images/home-2.jpg",
];

const ACCENT_PRESETS = [
  { name: "Luxe Teal", accent: "#086658", accentDark: "#0B3A32" },
  { name: "Deep Forest", accent: "#245C46", accentDark: "#123A2B" },
  { name: "Slate", accent: "#3C575A", accentDark: "#22383B" },
  { name: "Clay", accent: "#9A5E45", accentDark: "#6E402E" },
  { name: "Ink", accent: "#2A302D", accentDark: "#121614" },
];

const weeklySeries = [
  { day: "Mon", value: 62 },
  { day: "Tue", value: 84 },
  { day: "Wed", value: 48 },
  { day: "Thu", value: 96 },
  { day: "Fri", value: 118 },
  { day: "Sat", value: 142 },
  { day: "Sun", value: 76 },
];

function RevenueChart() {
  const max = Math.max(...weeklySeries.map((d) => d.value));
  return (
    <div className="rounded-[6px] rounded-[6px] border border-[var(--border)] bg-white p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="kicker mb-1">Last 7 days</p>
          <h3 className="text-[24px] font-bold tracking-[-0.04em]">Store performance</h3>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[13px] font-medium text-[var(--accent-dark)]">
          <TrendingUp className="h-3.5 w-3.5" /> +18.4%
        </span>
      </div>
      <div className="mt-7 flex h-44 items-end justify-between gap-2 sm:gap-4">
        {weeklySeries.map((d) => (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
            <div className="relative flex h-36 w-full items-end justify-center">
              <div
                className="w-full max-w-[42px] rounded-t-[3px] transition-all duration-500 hover:opacity-85"
                style={{
                  height: `${(d.value / max) * 100}%`,
                  background: "var(--accent)",
                }}
                title={`${d.day}: ₦${(d.value * 1000).toLocaleString("en-NG")}`}
              />
            </div>
            <span className="text-[13px] text-[var(--muted)]">{d.day}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-[var(--border)] pt-3 text-[13px] text-[var(--muted)]">
        Illustrative demo analytics · Connect your store backend to track live revenue.
      </p>
    </div>
  );
}

export function AdminDashboard() {
  const {
    products,
    orders,
    branding,
    updateProduct,
    addProduct,
    deleteProduct,
    restockProduct,
    updateOrderStatus,
    updateBranding,
    resetDemoData,
  } = useStore();

  const [tab, setTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [productCategory, setProductCategory] = useState("all");
  const [orderSearch, setOrderSearch] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "blazers",
    price: "",
    compareAtPrice: "",
    stock: "10",
    description: "",
    image: IMAGE_LIBRARY[0],
    badge: "" as Product["badge"] | "",
  });

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0),
    [orders]
  );
  const lowStock = useMemo(() => products.filter((p) => p.stock <= 10), [products]);
  const totalStock = useMemo(() => products.reduce((s, p) => s + p.stock, 0), [products]);
  const customers = useMemo(() => {
    const map = new Map<string, { name: string; phone: string; email: string; orders: number; spent: number }>();
    orders.forEach((o) => {
      const key = o.customer.phone;
      const existing = map.get(key);
      if (existing) {
        existing.orders += 1;
        if (o.status !== "Cancelled") existing.spent += o.total;
      } else {
        map.set(key, {
          name: o.customer.name,
          phone: o.customer.phone,
          email: o.customer.email,
          orders: 1,
          spent: o.status === "Cancelled" ? 0 : o.total,
        });
      }
    });
    return [...map.values()].sort((a, b) => b.spent - a.spent);
  }, [orders]);

  const filteredProducts = products.filter(
    (p) =>
      (productCategory === "all" || p.category === productCategory) &&
      p.name.toLowerCase().includes(productSearch.toLowerCase())
  );
  const filteredOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.phone.includes(orderSearch)
  );

  const openAdd = () => {
    setEditing(null);
    setForm({ name: "", category: "blazers", price: "", compareAtPrice: "", stock: "10", description: "", image: IMAGE_LIBRARY[0], badge: "" });
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name,
      category: p.category,
      price: String(p.price),
      compareAtPrice: p.compareAtPrice ? String(p.compareAtPrice) : "",
      stock: String(p.stock),
      description: p.description,
      image: p.images[0],
      badge: p.badge ?? "",
    });
    setModalOpen(true);
  };

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(form.price);
    if (!form.name.trim() || !price) return;
    const slug = form.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const base: Product = {
      id: editing?.id ?? `prd-${Date.now()}`,
      slug: editing?.slug ?? slug,
      name: form.name.trim(),
      category: form.category,
      price,
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      description: form.description.trim() || "A curated Clarenhub Store essential.",
      details: editing?.details ?? ["Quality-checked in Lagos", "Nationwide delivery available"],
      images: [form.image, ...(editing?.images.slice(1) ?? [form.image])],
      colors: editing?.colors ?? [{ name: "Signature", hex: "#C6A267" }],
      sizes: editing?.sizes ?? ["S", "M", "L", "XL"],
      stock: Number(form.stock) || 0,
      badge: form.badge || undefined,
      rating: editing?.rating ?? 4.8,
      reviewCount: editing?.reviewCount ?? 0,
      featured: editing?.featured ?? false,
      newArrival: editing?.newArrival ?? true,
      createdAt: editing?.createdAt ?? new Date().toISOString(),
    };
    if (editing) updateProduct(base);
    else addProduct(base);
    setModalOpen(false);
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-[var(--ink)] text-white">
      <div className="flex items-center justify-between border-b border-white/15 px-5 py-5">
        <div className="flex items-center gap-2.5">
          <div>
            <p className="text-[22px] font-bold leading-none tracking-[-0.045em]">
              {branding.name}
            </p>
            <p className="mt-1 text-[13px] text-[#9fb3ad]">
              Store Admin
            </p>
          </div>
        </div>
        <button type="button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} className="p-1 lg:hidden">
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-5">
        <p className="px-3 pb-2 text-[13px] text-white/40">
          Management
        </p>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => { setTab(id); setSidebarOpen(false); }}
            className={`flex w-full items-center gap-3 px-3 py-3 text-left text-[15px] transition ${
              tab === id
                ? "bg-white/10 font-semibold text-white"
                : "text-white/60 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon className={`h-4 w-4 ${tab === id ? "text-[var(--accent)]" : ""}`} />
            {label}
            {id === "orders" && orders.filter((o) => o.status === "Pending").length > 0 && (
              <span className="ml-auto rounded-full bg-[var(--accent)] px-2 py-0.5 text-[12px] font-medium text-white">
                {orders.filter((o) => o.status === "Pending").length}
              </span>
            )}
          </button>
        ))}
      </nav>
      <div className="border-t border-white/15 p-4">
        <Link
          href="/"
          className="flex items-center justify-between rounded-full border border-white/30 px-4 py-2.5 text-[14px] font-medium transition hover:border-white hover:bg-white hover:text-[var(--ink)]"
        >
          View Live Store
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <p className="mt-3 text-[12px] text-white/40">
          Demo dashboard · Changes saved in your browser
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[95] flex bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <div className="h-full w-72" onClick={(e) => e.stopPropagation()}>{sidebar}</div>
        </div>
      )}

      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 lg:block">{sidebar}</aside>

        <div className="min-w-0 flex-1">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)]/95 px-4 py-4 backdrop-blur-md sm:px-8">
            <div className="flex items-center gap-3">
              <button type="button" aria-label="Open sidebar" onClick={() => setSidebarOpen(true)} className="p-1 lg:hidden">
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-[clamp(26px,3vw,38px)] font-bold leading-none tracking-[-0.045em]">
                  {TABS.find((t) => t.id === tab)?.label}
                </h1>
                <p className="mt-1 text-[13px] text-[var(--muted)]">
                  {new Intl.DateTimeFormat("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date())}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-[13px] font-medium text-[var(--accent-dark)] sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /> Demo mode
              </span>
              <Link href="/" className="btn btn-outline min-h-[44px] px-5 text-[14px]">
                Storefront <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </header>

          <main className="p-4 sm:p-8 max-w-[1440px]">
            {/* ── OVERVIEW ─────────────────────────────────────────── */}
            {tab === "overview" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Total Revenue", value: formatNaira(totalRevenue), sub: "From all non-cancelled orders", icon: TrendingUp },
                    { label: "Total Orders", value: String(orders.length), sub: `${orders.filter((o) => o.status === "Pending").length} awaiting confirmation`, icon: ShoppingBag },
                    { label: "Catalogue Products", value: String(products.length), sub: `${totalStock} units in stock`, icon: Package },
                    { label: "Low Stock Alerts", value: String(lowStock.length), sub: "10 units or fewer", icon: AlertTriangle },
                  ].map(({ label, value, sub, icon: Icon }) => (
                    <div key={label} className="rounded-[6px] rounded-[6px] border border-[var(--border)] bg-white p-5">
                      <div className="flex items-center justify-between">
                        <p className="text-[14px] text-[var(--muted)]">{label}</p>
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--paper)] text-[var(--accent)]">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-5 text-[clamp(26px,2.6vw,36px)] font-bold leading-none tracking-[-0.045em]">{value}</p>
                      <p className="mt-2 text-[13px] text-[var(--muted)]">{sub}</p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                  <RevenueChart />
                  <div className="rounded-[6px] rounded-[6px] border border-[var(--border)] bg-white p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[22px] font-bold tracking-[-0.035em]">Low stock alerts</h3>
                      <button type="button" onClick={() => setTab("inventory")} className="ulink text-[14px] text-[var(--muted)]">
                        Manage
                      </button>
                    </div>
                    <ul className="mt-4 divide-y divide-[var(--border)]">
                      {lowStock.slice(0, 6).map((p) => (
                        <li key={p.id} className="flex items-center gap-3 py-3">
                          <div className="relative h-11 w-9 shrink-0 overflow-hidden rounded-[4px] bg-[var(--paper)]">
                            <Image src={p.images[0]} alt="" fill sizes="36px" className="object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[15px] font-medium">{p.name}</p>
                            <p className="text-[13px] text-[var(--muted)]">{p.stock} left</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => restockProduct(p.id, 10)}
                            className="rounded-full bg-[var(--paper)] px-3.5 py-1.5 text-[13px] font-medium transition hover:bg-[var(--ink)] hover:text-white"
                          >
                            +10
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-[6px] rounded-[6px] border border-[var(--border)] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[22px] font-bold tracking-[-0.035em]">Recent orders</h3>
                    <button type="button" onClick={() => setTab("orders")} className="ulink text-[14px] text-[var(--muted)]">
                      View all orders
                    </button>
                  </div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-[15px]">
                      <thead className="border-b border-[var(--border)] text-[13px] text-[var(--muted)]">
                        <tr><th className="py-3 pr-4 font-medium">Order</th><th className="py-3 pr-4 font-medium">Customer</th><th className="py-3 pr-4 font-medium">Date</th><th className="py-3 pr-4 font-medium">Payment</th><th className="py-3 pr-4 font-medium">Total</th><th className="py-3 font-medium">Status</th></tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {orders.slice(0, 6).map((o) => (
                          <tr key={o.id}>
                            <td className="py-3 pr-4 font-semibold">{o.id}</td>
                            <td className="py-3 pr-4">{o.customer.name}<span className="block text-[13px] text-[var(--muted)]">{o.customer.city}</span></td>
                            <td className="py-3 pr-4 text-[13px] text-[var(--muted)]">{formatDate(o.createdAt)}</td>
                            <td className="py-3 pr-4 text-[13px]">{o.paymentMethod}</td>
                            <td className="py-3 pr-4 font-semibold">{formatNaira(o.total)}</td>
                            <td className="py-3"><span className={`inline-block rounded-full px-3 py-1 text-[12px] font-medium ${statusStyles[o.status]}`}>{o.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ── PRODUCTS ─────────────────────────────────────────── */}
            {tab === "products" && (
              <div className="rounded-[6px] border border-[var(--border)] bg-white">
                <div className="flex flex-col gap-3 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                    <div className="relative max-w-xs flex-1">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
                      <input value={productSearch} onChange={(e) => setProductSearch(e.target.value)} placeholder="Search products..." className="field py-2 pl-9 text-sm" aria-label="Search products" />
                    </div>
                    <select value={productCategory} onChange={(e) => setProductCategory(e.target.value)} className="field max-w-[220px] py-2 text-sm" aria-label="Filter by category">
                      <option value="all">All Categories</option>
                      {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                    </select>
                  </div>
                  <button type="button" onClick={openAdd} className="btn btn-primary px-4 py-2.5">
                    <Plus className="h-4 w-4" /> Add Product
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead className="bg-[var(--bg)] text-[13px] text-[var(--muted)]">
                      <tr><th className="p-4">Product</th><th className="p-4">Category</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[var(--bg)]/60">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="relative h-12 w-10 shrink-0 overflow-hidden bg-[var(--paper)]">
                                <Image src={p.images[0]} alt="" fill sizes="40px" className="object-cover" />
                              </div>
                              <div className="max-w-[240px]">
                                <p className="truncate font-medium">{p.name}</p>
                                <p className="text-xs text-[var(--muted)]">{p.badge ?? "Standard"}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-xs capitalize text-[var(--muted)]">{p.category.replace(/-/g, " ")}</td>
                          <td className="p-4 font-semibold">{formatNaira(p.price)}</td>
                          <td className="p-4">
                            <span className={`text-[14px] font-medium ${p.stock <= 5 ? "text-[var(--accent)]" : "text-[var(--ink)]"}`}>
                              {p.stock} units
                            </span>
                          </td>
                          <td className="p-4">
                            <span className={`rounded-full px-3 py-1 text-[12px] font-medium ${p.stock > 0 ? "bg-[var(--accent-soft)] text-[var(--accent-dark)]" : "bg-[var(--paper)] text-[var(--muted)]"}`}>
                              {p.stock > 0 ? "Active" : "Sold Out"}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="inline-flex gap-1.5">
                              <button type="button" aria-label={`Edit ${p.name}`} onClick={() => openEdit(p)} className="p-2 text-[var(--muted)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--ink)]">
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button type="button" aria-label={`Delete ${p.name}`} onClick={() => deleteProduct(p.id)} className="p-2 text-[var(--muted)] transition hover:bg-[#FBE9E9] hover:text-[var(--muted)]">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="border-t border-[var(--border)] p-4 text-xs text-[var(--muted)]">
                  Showing {filteredProducts.length} of {products.length} products · Edits appear immediately on the live storefront.
                </p>
              </div>
            )}

            {/* ── ORDERS ───────────────────────────────────────────── */}
            {tab === "orders" && (
              <div className="rounded-[6px] border border-[var(--border)] bg-white">
                <div className="flex flex-col gap-3 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative max-w-xs flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
                    <input value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} placeholder="Search order ID, name or phone..." className="field py-2 pl-9 text-sm" aria-label="Search orders" />
                  </div>
                  <p className="text-xs text-[var(--muted)]">{filteredOrders.length} orders</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[850px] text-left text-sm">
                    <thead className="bg-[var(--bg)] text-[13px] text-[var(--muted)]">
                      <tr><th className="p-4">Order</th><th className="p-4">Customer</th><th className="p-4">Items</th><th className="p-4">Total</th><th className="p-4">Payment</th><th className="p-4">Status</th><th className="p-4 text-right">Contact</th></tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {filteredOrders.map((o) => (
                        <tr key={o.id} className="hover:bg-[var(--bg)]/60">
                          <td className="p-4">
                            <p className="font-semibold">{o.id}</p>
                            <p className="text-xs text-[var(--muted)]">{formatDate(o.createdAt)}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">{o.customer.name}</p>
                            <p className="text-xs text-[var(--muted)]">{o.customer.city} · {o.customer.phone}</p>
                          </td>
                          <td className="p-4 text-xs text-[var(--muted)]">{o.items.reduce((s, i) => s + i.qty, 0)} items</td>
                          <td className="p-4 font-semibold">{formatNaira(o.total)}</td>
                          <td className="p-4 text-xs">{o.paymentMethod}</td>
                          <td className="p-4">
                            <div className="relative inline-flex items-center">
                              <select
                                value={o.status}
                                onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                                aria-label={`Status for order ${o.id}`}
                                className={`appearance-none rounded-full px-3 py-1.5 pr-7 text-[13px] font-medium outline-none ${statusStyles[o.status]}`}
                              >
                                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                              </select>
                              <ChevronDown className="pointer-events-none absolute right-2 h-3 w-3" />
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            <a
                              href={whatsappUrl(`Hello ${o.customer.name.split(" ")[0]}! This is ${branding.name} regarding your order ${o.id} (${formatNaira(o.total)}).`, o.customer.phone)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp ${o.customer.name}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                            >
                              <MessageCircle className="h-4 w-4" /> WhatsApp
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── INVENTORY ────────────────────────────────────────── */}
            {tab === "inventory" && (
              <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Total Units", value: totalStock, tone: "text-[var(--ink)]" },
                    { label: "Low Stock (≤10)", value: lowStock.length, tone: "text-[var(--muted)]" },
                    { label: "Out of Stock", value: products.filter((p) => p.stock === 0).length, tone: "text-[var(--muted)]" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-[6px] border border-[var(--border)] bg-white p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">{s.label}</p>
                      <p className={`mt-2 text-3xl font-semibold ${s.tone}`}>{s.value}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-[6px] border border-[var(--border)] bg-white">
                  <div className="border-b border-[var(--border)] p-5">
                    <h3 className="text-xl font-medium">Stock Levels</h3>
                    <p className="mt-1 text-xs text-[var(--muted)]">Sorted by lowest stock first. Restock with one click.</p>
                  </div>
                  <ul className="divide-y divide-[var(--border)]">
                    {[...products].sort((a, b) => a.stock - b.stock).map((p) => {
                      const pct = Math.min(100, Math.round((p.stock / 50) * 100));
                      return (
                        <li key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                          <div className="relative h-12 w-10 shrink-0 overflow-hidden bg-[var(--paper)]">
                            <Image src={p.images[0]} alt="" fill sizes="40px" className="object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{p.name}</p>
                            <div className="mt-2 h-1.5 w-full max-w-sm bg-[var(--paper)]">
                              <div
                                className="h-full"
                                style={{ width: `${Math.max(pct, 3)}%`, background: p.stock <= 5 ? "var(--ink)" : p.stock <= 10 ? "#7a8a84" : "var(--accent)" }}
                              />
                            </div>
                          </div>
                          <span className="text-sm font-semibold">{p.stock} units</span>
                          <button type="button" onClick={() => restockProduct(p.id, 10)} className="btn btn-outline px-3 py-2 text-[10px]">
                            <Plus className="h-3.5 w-3.5" /> Restock 10
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}

            {/* ── CUSTOMERS ────────────────────────────────────────── */}
            {tab === "customers" && (
              <div className="rounded-[6px] border border-[var(--border)] bg-white">
                <div className="border-b border-[var(--border)] p-5">
                  <h3 className="text-xl font-medium">Customer Directory</h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {customers.length} unique customers built from your order history.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="bg-[var(--bg)] text-[13px] text-[var(--muted)]">
                      <tr><th className="p-4">Customer</th><th className="p-4">Phone / WhatsApp</th><th className="p-4">Email</th><th className="p-4">Orders</th><th className="p-4">Lifetime Value</th><th className="p-4 text-right">Action</th></tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {customers.map((c) => (
                        <tr key={c.phone} className="hover:bg-[var(--bg)]/60">
                          <td className="p-4 font-medium">{c.name}</td>
                          <td className="p-4 text-xs">{c.phone}</td>
                          <td className="p-4 text-xs text-[var(--muted)]">{c.email || "—"}</td>
                          <td className="p-4">{c.orders}</td>
                          <td className="p-4 font-semibold">{formatNaira(c.spent)}</td>
                          <td className="p-4 text-right">
                            <a
                              href={whatsappUrl(`Hello ${c.name.split(" ")[0]}! Thank you for shopping with ${branding.name}. We'd love to show you our newest arrivals.`, c.phone)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                            >
                              <MessageCircle className="h-4 w-4" /> Message
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── BRAND SETTINGS ───────────────────────────────────── */}
            {tab === "settings" && (
              <div className="grid gap-6 lg:grid-cols-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateBranding({
                      name: branding.name,
                      whatsapp: branding.whatsapp,
                      announcement: branding.announcement,
                      accent: branding.accent,
                      accentDark: branding.accentDark,
                    });
                  }}
                  className="space-y-5 rounded-[6px] border border-[var(--border)] bg-white p-6 sm:p-8"
                >
                  <div>
                    <h3 className="text-2xl font-medium">White-Label Branding</h3>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Preview how the store looks for any prospect. Changes apply live across the storefront and are saved in your browser.
                    </p>
                  </div>
                  <div>
                    <label className="field-label" htmlFor="br-name">Business Name</label>
                    <input id="br-name" className="field" value={branding.name} onChange={(e) => updateBranding({ name: e.target.value })} />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="br-wa">WhatsApp Number (international digits)</label>
                    <input id="br-wa" className="field" value={branding.whatsapp} onChange={(e) => updateBranding({ whatsapp: e.target.value })} />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="br-ann">Announcement Bar</label>
                    <input id="br-ann" className="field" value={branding.announcement} onChange={(e) => updateBranding({ announcement: e.target.value })} />
                  </div>
                  <div>
                    <p className="field-label">Accent Colour Theme</p>
                    <div className="flex flex-wrap gap-2">
                      {ACCENT_PRESETS.map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => updateBranding({ accent: preset.accent, accentDark: preset.accentDark })}
                          className={`flex items-center gap-2 border px-3 py-2 text-xs font-medium transition ${
                            branding.accent === preset.accent ? "border-[var(--ink)] bg-[var(--bg)]" : "border-[var(--border)] hover:border-[var(--ink)]"
                          }`}
                        >
                          <span className="h-4 w-4 rounded-full" style={{ background: preset.accent }} />
                          {preset.name}
                          {branding.accent === preset.accent && <CheckCircle2 className="h-3.5 w-3.5" />}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary">Save Brand Settings</button>
                </form>

                <div className="space-y-6">
                  <div className="rounded-[6px] border border-[var(--border)] bg-white p-6 sm:p-8">
                    <h3 className="text-2xl font-medium">ClarenHub Customisation Guide</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      Every storefront detail for a prospect is editable from one configuration file — no redesign required:
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink)]">
                      <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-dark)]" /><span><code>src/config/store.ts</code> — logo monogram, business name, WhatsApp, address, colours, delivery fees &amp; payment keys</span></li>
                      <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-dark)]" /><span><code>src/data/products.ts</code> &amp; <code>categories.ts</code> — catalogue, categories, Naira prices &amp; imagery</span></li>
                      <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-dark)]" /><span><code>src/data/content.ts</code> — testimonials, FAQs &amp; shipping policy</span></li>
                    </ul>
                    <Link href="/" className="btn btn-outline mt-6">Preview Live Storefront <ArrowUpRight className="h-4 w-4" /></Link>
                  </div>
                  <div className="rounded-[6px] border border-[var(--border)] bg-[var(--paper)] p-6">
                    <h3 className="text-[22px] font-bold tracking-[-0.035em]">Reset demo data</h3>
                    <p className="mt-2 text-[14px] text-[var(--muted)]">
                      Restore the original Clarenhub Store products, orders, branding and empty cart.
                    </p>
                    <button type="button" onClick={resetDemoData} className="btn btn-outline mt-5">
                      <RotateCcw className="h-4 w-4" /> Reset everything
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 p-4" onClick={() => setModalOpen(false)} role="dialog" aria-modal="true" aria-label={editing ? "Edit product" : "Add product"}>
          <div className="animate-fade-in max-h-[92vh] w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-medium">{editing ? "Edit Product" : "Add New Product"}</h2>
              <button type="button" aria-label="Close modal" onClick={() => setModalOpen(false)} className="p-1"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={saveProduct} className="mt-6 space-y-4">
              <div>
                <label className="field-label" htmlFor="pd-name">Product Name *</label>
                <input id="pd-name" className="field" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Lekki Linen Blazer" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="pd-cat">Category</label>
                  <select id="pd-cat" className="field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="pd-badge">Badge</label>
                  <select id="pd-badge" className="field" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value as Product["badge"] | "" })}>
                    <option value="">None</option>
                    <option value="Bestseller">Bestseller</option>
                    <option value="New">New</option>
                    <option value="Sale">Sale</option>
                    <option value="Limited">Limited</option>
                    <option value="Thrift Find">Thrift Find</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="field-label" htmlFor="pd-price">Price (₦) *</label>
                  <input id="pd-price" className="field" type="number" min="0" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </div>
                <div>
                  <label className="field-label" htmlFor="pd-compare">Compare At (₦)</label>
                  <input id="pd-compare" className="field" type="number" min="0" value={form.compareAtPrice} onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })} />
                </div>
                <div>
                  <label className="field-label" htmlFor="pd-stock">Stock</label>
                  <input id="pd-stock" className="field" type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="field-label" htmlFor="pd-desc">Description</label>
                <textarea id="pd-desc" className="field min-h-[90px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div>
                <p className="field-label">Product Image</p>
                <div className="grid grid-cols-5 gap-2 sm:grid-cols-8">
                  {IMAGE_LIBRARY.map((img) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setForm({ ...form, image: img })}
                      className={`relative aspect-square overflow-hidden border-2 ${form.image === img ? "border-[var(--accent)]" : "border-transparent"}`}
                    >
                      <Image src={img} alt="" fill sizes="60px" className="object-cover" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn btn-primary flex-1">{editing ? "Save Changes" : "Create Product"}</button>
                <button type="button" onClick={() => setModalOpen(false)} className="btn btn-outline">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
