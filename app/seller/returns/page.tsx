"use client";

import { useState } from "react";

interface ReturnRequest {
  id: string;
  orderId: string;
  customer: string;
  product: string;
  reason: string;
  status: "requested" | "approved" | "received" | "refunded" | "rejected";
  date: string;
  amount: number;
}

export default function ReturnsPage() {
  const [returns] = useState<ReturnRequest[]>([
    { id: "1", orderId: "ORD-001", customer: "Sophie M.", product: "Pearl Necklace", reason: "Wrong size", status: "requested", date: "2025-05-28", amount: 24.99 },
    { id: "2", orderId: "ORD-002", customer: "Emma R.", product: "Silk Scrunchie", reason: "Changed mind", status: "approved", date: "2025-05-25", amount: 8.99 },
  ]);

  const statusColors: Record<string, string> = {
    requested: "bg-amber-100 text-amber-700",
    approved: "bg-blue-100 text-blue-700",
    received: "bg-purple-100 text-purple-700",
    refunded: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Returns & Refunds</h2>
        <p className="text-sm text-gray-500 mt-1">Manage customer return requests</p>
      </div>

      {returns.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <span className="text-4xl mb-4 block">↩️</span>
          <p className="text-gray-500">No return requests</p>
        </div>
      ) : (
        <div className="space-y-3">
          {returns.map((r) => (
            <div key={r.id} className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-gray-900">{r.product}</p>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${statusColors[r.status]}`}>{r.status}</span>
                  </div>
                  <p className="text-xs text-gray-500">Order {r.orderId} • {r.customer} • {r.date}</p>
                  <p className="text-xs text-gray-400 mt-1">Reason: {r.reason}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">£{r.amount.toFixed(2)}</span>
                  {r.status === "requested" && (
                    <>
                      <button className="px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition">Approve</button>
                      <button className="px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition">Reject</button>
                    </>
                  )}
                  {r.status === "received" && (
                    <button className="px-3 py-1.5 text-xs font-medium text-brand bg-brand/10 border border-brand/20 rounded-lg hover:bg-brand/20 transition">Issue Refund</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
