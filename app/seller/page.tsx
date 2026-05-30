"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { IOrder, IProduct } from "@/types";

export default function SellerDashboard() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [o, p] = await Promise.all([
          fetch("/api/orders").then((r) => r.json()),
          fetch("/api/products").then((r) => r.json()),
        ]);
        setOrders(o.data || []);
        setProducts(p.data || []);
      } catch {}
      setLoading(false);
    };
    fetchData();
  }, []);

  const totalRevenue = orders.filter((o) => o.status === "delivered").reduce((s, o) => s + o.totalPrice, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const processingOrders = orders.filter((o) => o.status === "processing").length;
  const deliveredOrders = orders.filter((o) => o.status === "delivered").length;
  const activeListings = products.filter((p) => p.stock > 0).length;
  const soldProducts = orders.reduce((s, o) => s + o.items.length, 0);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Welcome back! Here is your store summary.</p>
        </div>
        <Link href="/seller/sell" className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition text-sm sm:hidden">
          + List New Item
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Total Revenue" value={`£${totalRevenue.toLocaleString()}`} icon="💰" color="bg-green-50 border-green-200 text-green-700" />
        <StatCard label="Total Orders" value={orders.length.toString()} icon="🛒" color="bg-blue-50 border-blue-200 text-blue-700" />
        <StatCard label="Active Listings" value={activeListings.toString()} icon="📦" color="bg-purple-50 border-purple-200 text-purple-700" />
        <StatCard label="Products Sold" value={soldProducts.toString()} icon="✅" color="bg-emerald-50 border-emerald-200 text-emerald-700" />
        <StatCard label="Pending Orders" value={pendingOrders.toString()} icon="⏳" color="bg-amber-50 border-amber-200 text-amber-700" />
        <StatCard label="Delivered" value={deliveredOrders.toString()} icon="🚚" color="bg-sky-50 border-sky-200 text-sky-700" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link href="/seller/sell" className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-200 hover:border-brand/30 hover:shadow-md transition-all text-center">
          <span className="text-2xl">➕</span>
          <span className="text-xs font-semibold text-gray-700">Sell Item</span>
        </Link>
        <Link href="/seller/orders" className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-200 hover:border-brand/30 hover:shadow-md transition-all text-center">
          <span className="text-2xl">📋</span>
          <span className="text-xs font-semibold text-gray-700">View Orders</span>
        </Link>
        <Link href="/seller/shipping" className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-200 hover:border-brand/30 hover:shadow-md transition-all text-center">
          <span className="text-2xl">🏷️</span>
          <span className="text-xs font-semibold text-gray-700">Print Labels</span>
        </Link>
        <Link href="/seller/analytics" className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-200 hover:border-brand/30 hover:shadow-md transition-all text-center">
          <span className="text-2xl">📈</span>
          <span className="text-xs font-semibold text-gray-700">Analytics</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Recent Orders</h3>
            <Link href="/seller/orders" className="text-xs text-brand font-medium hover:underline">View All →</Link>
          </div>
          {orders.length === 0 ? (
            <p className="text-sm text-gray-500 py-8 text-center">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((o) => (
                <div key={o._id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{o.shippingAddress?.fullName || "Customer"}</p>
                    <p className="text-xs text-gray-500">{o.items.length} item{o.items.length > 1 ? "s" : ""} • {new Date(o.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">£{o.totalPrice.toFixed(2)}</p>
                    <StatusBadge status={o.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Top Products</h3>
            <Link href="/seller/listings" className="text-xs text-brand font-medium hover:underline">View All →</Link>
          </div>
          {products.length === 0 ? (
            <p className="text-sm text-gray-500 py-8 text-center">No products yet</p>
          ) : (
            <div className="space-y-3">
              {products.slice(0, 5).map((p) => (
                <div key={p._id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                    {p.images?.[0] ? (
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No img</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{p.name}</p>
                    <p className="text-xs text-gray-500">{p.stock} in stock</p>
                  </div>
                  <p className="text-sm font-bold text-brand">£{p.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Low Stock Alert */}
      {products.filter((p) => p.stock <= 5 && p.stock > 0).length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
            <span>⚠️</span> Low Stock Alert
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {products.filter((p) => p.stock <= 5 && p.stock > 0).map((p) => (
              <div key={p._id} className="flex items-center justify-between bg-white rounded-lg p-3 border border-amber-100">
                <span className="text-sm text-gray-700 truncate">{p.name}</span>
                <span className="text-xs font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">{p.stock} left</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, icon, color }: { label: string; value: string; icon: string; color: string }) {
  return (
    <div className={`p-4 rounded-xl border ${color}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <span className="text-[10px] sm:text-xs font-medium opacity-70 uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-xl sm:text-2xl font-bold">{value}</p>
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
    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${colors[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}
