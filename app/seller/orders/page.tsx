"use client";

import { useState, useEffect } from "react";
import type { IOrder } from "@/types";

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];
const shippingProviders = ["Royal Mail", "Evri", "DPD", "UPS", "DHL", "Parcelforce"];

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);

  useEffect(() => {
    fetch("/api/orders").then((r) => r.json()).then((d) => { setOrders(d.data || []); setLoading(false); });
  }, []);

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const updateStatus = async (orderId: string, status: string) => {
    await fetch(`/api/orders/${orderId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setOrders(orders.map((o) => o._id === orderId ? { ...o, status: status as any } : o));
    setSelectedOrder(null);
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div></div>;

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Orders Management</h2>
        <p className="text-sm text-gray-500 mt-1">{orders.length} total orders</p>
      </div>

      {/* Status filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {["all", ...statusOptions].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition capitalize ${filter === s ? "bg-brand text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
            {s} {s !== "all" && <span className="ml-1 opacity-70">({orders.filter((o) => o.status === s).length})</span>}
          </button>
        ))}
      </div>

      {/* Orders */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <p className="text-gray-500">No orders found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <div key={order._id} className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-gray-900">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{new Date(order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand/20"
                  >
                    {statusOptions.map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
                  </select>
                  <button onClick={() => setSelectedOrder(selectedOrder?._id === order._id ? null : order)}
                    className="px-3 py-1.5 text-xs font-medium text-brand border border-brand/20 rounded-lg hover:bg-brand/5 transition">
                    {selectedOrder?._id === order._id ? "Close" : "Details"}
                  </button>
                </div>
              </div>

              {/* Customer & Total */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-4">
                  <span className="text-gray-600">👤 {order.shippingAddress?.fullName || "N/A"}</span>
                  <span className="text-gray-400">📍 {order.shippingAddress?.city || "N/A"}</span>
                </div>
                <p className="text-lg font-bold text-gray-900">£{order.totalPrice.toFixed(2)}</p>
              </div>

              {/* Items */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex flex-wrap gap-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5">
                      <span className="text-xs text-gray-700">{item.name}</span>
                      <span className="text-[10px] text-gray-400">×{item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expanded details */}
              {selectedOrder?._id === order._id && (
                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-gray-900 mb-2">Shipping Address</p>
                    <p className="text-gray-600">{order.shippingAddress?.fullName}</p>
                    <p className="text-gray-600">{order.shippingAddress?.address}</p>
                    <p className="text-gray-600">{order.shippingAddress?.city}, {order.shippingAddress?.postcode}</p>
                    <p className="text-gray-600">{order.shippingAddress?.phone}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 mb-2">Order Details</p>
                    <p className="text-gray-600">Payment: {order.paymentMethod || "Card"}</p>
                    <p className="text-gray-600">Items: £{order.itemsPrice?.toFixed(2)}</p>
                    <p className="text-gray-600">Delivery: £{order.deliveryPrice?.toFixed(2)}</p>
                    <p className="text-gray-900 font-bold">Total: £{order.totalPrice.toFixed(2)}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${colors[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}
