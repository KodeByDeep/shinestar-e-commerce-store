"use client";

import { useState, useEffect } from "react";
import type { IOrder, OrderStatus } from "@/types";

const tabs: ("all" | OrderStatus)[] = ["all", "pending", "processing", "shipped", "delivered", "cancelled"];
const validNext: Record<OrderStatus, OrderStatus[]> = {
  pending: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered", "cancelled"],
  delivered: [],
  cancelled: [],
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [tab, setTab] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    const res = await fetch("/api/orders");
    const json = await res.json();
    setOrders(json.data || []);
    setLoading(false);
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/orders/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchOrders();
  };

  const filtered = tab === "all" ? orders : orders.filter((o) => o.status === tab);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Orders</h1>
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-full text-sm capitalize transition ${tab === t ? "bg-brand text-white" : "bg-gray-200 text-gray-600 hover:bg-gray-300"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="bg-white rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-gray-500 border-b bg-gray-50"><th className="p-3">ID</th><th className="p-3">Customer</th><th className="p-3">Total</th><th className="p-3">Status</th><th className="p-3">Action</th></tr></thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o._id} className="border-b last:border-0">
                <td className="p-3 font-mono text-xs">{o._id.slice(0, 8)}</td>
                <td className="p-3">{o.shippingAddress?.fullName || "N/A"}</td>
                <td className="p-3">£{o.totalPrice.toFixed(2)}</td>
                <td className="p-3"><span className="px-2 py-0.5 rounded-full text-xs bg-gray-100">{o.status}</span></td>
                <td className="p-3">
                  {validNext[o.status as OrderStatus]?.length > 0 ? (
                    <select onChange={(e) => updateStatus(o._id, e.target.value)} defaultValue=""
                      className="text-xs border rounded px-2 py-1">
                      <option value="" disabled>Update...</option>
                      {validNext[o.status as OrderStatus].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  ) : <span className="text-xs text-gray-400">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
