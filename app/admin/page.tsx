"use client";

import { useState, useEffect } from "react";
import type { IOrder, IProduct, IUser } from "@/types";

export default function AdminDashboard() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [products, setProducts] = useState<IProduct[]>([]);
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      const [o, p, u] = await Promise.all([
        fetch("/api/orders").then((r) => r.json()),
        fetch("/api/products").then((r) => r.json()),
        fetch("/api/users").then((r) => r.json()),
      ]);
      setOrders(o.data || []);
      setProducts(p.data || []);
      setUsers(u.data || []);
      setLoading(false);
    };
    fetchAll();
  }, []);

  const revenue = orders.filter((o) => o.status === "delivered").reduce((s, o) => s + o.totalPrice, 0);
  const lowStock = products.filter((p) => p.stock < 5);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Revenue" value={`£${revenue.toLocaleString()}`} color="bg-green-50 text-green-700" />
        <StatCard label="Orders" value={orders.length.toString()} color="bg-blue-50 text-blue-700" />
        <StatCard label="Products" value={products.length.toString()} color="bg-purple-50 text-purple-700" />
        <StatCard label="Customers" value={users.length.toString()} color="bg-amber-50 text-amber-700" />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg p-5">
        <h2 className="font-semibold mb-4">Recent Orders</h2>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-gray-500 border-b"><th className="pb-2">ID</th><th className="pb-2">Customer</th><th className="pb-2">Total</th><th className="pb-2">Status</th></tr></thead>
          <tbody>
            {orders.slice(0, 5).map((o) => (
              <tr key={o._id} className="border-b last:border-0">
                <td className="py-2 font-mono text-xs">{o._id.slice(0, 8)}</td>
                <td className="py-2">{o.shippingAddress?.fullName || "N/A"}</td>
                <td className="py-2">£{o.totalPrice.toFixed(2)}</td>
                <td className="py-2"><span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100">{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Low Stock */}
      {lowStock.length > 0 && (
        <div className="bg-white rounded-lg p-5">
          <h2 className="font-semibold text-red-600 mb-3">Low Stock Alert</h2>
          {lowStock.map((p) => (
            <div key={p._id} className="flex justify-between py-2 text-sm border-b last:border-0">
              <span>{p.name}</span>
              <span className="text-red-600 font-medium">{p.stock} left</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className={`p-5 rounded-lg ${color}`}>
      <p className="text-xs font-medium opacity-70">{label}</p>
      <p className="text-xl font-bold mt-1">{value}</p>
    </div>
  );
}
