import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Business Dashboard",
  description:
    "Clarenhub Store store management concept — products, orders, inventory, customers and white-label brand settings.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
