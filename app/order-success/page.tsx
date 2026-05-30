"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") || "";

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        {orderId && <p className="text-sm text-gray-500 mb-1">Order ID: <span className="font-mono text-brand">{orderId.slice(0, 12)}...</span></p>}
        <p className="text-gray-600 mb-8">Your order will arrive in 3-5 business days.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/my-orders" className="px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition">
            Track My Order
          </Link>
          <Link href="/products" className="px-6 py-3 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
