"use client";

import { useState, useEffect } from "react";
import type { IOrder } from "@/types";

export default function PaymentsPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders").then((r) => r.json()).then((d) => { setOrders(d.data || []); setLoading(false); });
  }, []);

  const totalRevenue = orders.reduce((s, o) => s + o.totalPrice, 0);
  const deliveredRevenue = orders.filter((o) => o.status === "delivered").reduce((s, o) => s + o.totalPrice, 0);
  const pendingRevenue = orders.filter((o) => o.status !== "delivered" && o.status !== "cancelled").reduce((s, o) => s + o.totalPrice, 0);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div></div>;

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Payments</h2>
        <p className="text-sm text-gray-500 mt-1">Track your earnings and withdrawals</p>
      </div>

      {/* Balance cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-5 text-white">
          <p className="text-sm opacity-80">Available Balance</p>
          <p className="text-3xl font-bold mt-1">£{deliveredRevenue.toLocaleString()}</p>
          <p className="text-xs opacity-60 mt-2">Ready to withdraw</p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl p-5 text-white">
          <p className="text-sm opacity-80">Pending Balance</p>
          <p className="text-3xl font-bold mt-1">£{pendingRevenue.toLocaleString()}</p>
          <p className="text-xs opacity-60 mt-2">Awaiting delivery confirmation</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl p-5 text-white">
          <p className="text-sm opacity-80">Total Revenue</p>
          <p className="text-3xl font-bold mt-1">£{totalRevenue.toLocaleString()}</p>
          <p className="text-xs opacity-60 mt-2">All time earnings</p>
        </div>
      </div>

      {/* Withdraw section */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-900 mb-4">Withdraw Funds</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="border border-gray-200 rounded-xl p-4 hover:border-brand/30 cursor-pointer transition">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏦</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">Bank Transfer</p>
                <p className="text-xs text-gray-500">2-3 business days</p>
              </div>
            </div>
          </div>
          <div className="border border-gray-200 rounded-xl p-4 hover:border-brand/30 cursor-pointer transition">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💳</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">PayPal</p>
                <p className="text-xs text-gray-500">Instant transfer</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction history */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-900 mb-4">Recent Transactions</h3>
        {orders.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-8">No transactions yet</p>
        ) : (
          <div className="space-y-2">
            {orders.slice(0, 10).map((o) => (
              <div key={o._id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${o.status === "delivered" ? "bg-green-100" : "bg-amber-100"}`}>
                    {o.status === "delivered" ? "✓" : "⏳"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Order #{o._id.slice(-6)}</p>
                    <p className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">+£{o.totalPrice.toFixed(2)}</p>
                  <p className={`text-[10px] font-medium capitalize ${o.status === "delivered" ? "text-green-600" : "text-amber-600"}`}>{o.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
