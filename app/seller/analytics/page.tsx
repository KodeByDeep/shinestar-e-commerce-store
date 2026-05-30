"use client";

import { useState, useEffect } from "react";
import type { IOrder, IProduct } from "@/types";

export default function AnalyticsPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/products").then((r) => r.json()),
    ]).then(([o, p]) => { setOrders(o.data || []); setProducts(p.data || []); setLoading(false); });
  }, []);

  const totalRevenue = orders.reduce((s, o) => s + o.totalPrice, 0);
  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;
  const totalItems = orders.reduce((s, o) => s + o.items.reduce((is, i) => is + i.quantity, 0), 0);

  // Category breakdown
  const categoryBreakdown = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div></div>;

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="text-sm text-gray-500 mt-1">Track your store performance</p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Total Revenue" value={`£${totalRevenue.toLocaleString()}`} change="+12%" positive />
        <MetricCard label="Total Orders" value={orders.length.toString()} change="+8%" positive />
        <MetricCard label="Avg Order Value" value={`£${avgOrderValue.toFixed(2)}`} change="+3%" positive />
        <MetricCard label="Items Sold" value={totalItems.toString()} change="+15%" positive />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue chart placeholder */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Revenue Overview</h3>
          <div className="h-48 flex items-end gap-2 px-4">
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month, i) => {
              const height = 30 + Math.random() * 70;
              return (
                <div key={month} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-gradient-to-t from-brand to-pink-400 rounded-t-md transition-all duration-500 hover:opacity-80"
                    style={{ height: `${height}%` }} />
                  <span className="text-[10px] text-gray-500">{month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Products by Category</h3>
          <div className="space-y-4">
            {Object.entries(categoryBreakdown).map(([cat, count]) => {
              const percentage = products.length > 0 ? (count / products.length) * 100 : 0;
              const colors: Record<string, string> = { Jewellery: "bg-amber-500", "Hair Accessories": "bg-pink-500", Clothing: "bg-purple-500" };
              return (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700 font-medium">{cat}</span>
                    <span className="text-gray-500">{count} items ({percentage.toFixed(0)}%)</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${colors[cat] || "bg-brand"} transition-all duration-500`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order status breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Order Status</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { status: "pending", color: "bg-amber-100 text-amber-700", icon: "⏳" },
              { status: "processing", color: "bg-blue-100 text-blue-700", icon: "⚙️" },
              { status: "shipped", color: "bg-purple-100 text-purple-700", icon: "📦" },
              { status: "delivered", color: "bg-green-100 text-green-700", icon: "✅" },
            ].map((s) => (
              <div key={s.status} className={`p-3 rounded-xl ${s.color}`}>
                <div className="flex items-center gap-2">
                  <span>{s.icon}</span>
                  <span className="text-xs font-medium capitalize">{s.status}</span>
                </div>
                <p className="text-xl font-bold mt-1">{orders.filter((o) => o.status === s.status).length}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top products */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Top Rated Products</h3>
          <div className="space-y-3">
            {products.sort((a, b) => b.rating - a.rating).slice(0, 5).map((p, i) => (
              <div key={p._id} className="flex items-center gap-3">
                <span className="text-sm font-bold text-gray-400 w-5">{i + 1}</span>
                <div className="w-8 h-8 rounded bg-gray-100 overflow-hidden shrink-0">
                  {p.images?.[0] && <img src={p.images[0]} alt="" className="w-full h-full object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">{p.name}</p>
                </div>
                <span className="text-xs text-amber-600 font-medium">⭐ {p.rating}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, change, positive }: { label: string; value: string; change: string; positive: boolean }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <p className="text-xs text-gray-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      <p className={`text-xs font-medium mt-1 ${positive ? "text-green-600" : "text-red-600"}`}>{change} vs last month</p>
    </div>
  );
}
