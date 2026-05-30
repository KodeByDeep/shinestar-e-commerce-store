"use client";

import Link from "next/link";

export default function DraftsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Drafts</h2>
        <p className="text-sm text-gray-500 mt-1">Unpublished listings saved for later</p>
      </div>
      <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
        <span className="text-4xl mb-4 block">📝</span>
        <p className="text-gray-500 mb-2">No drafts yet</p>
        <p className="text-sm text-gray-400 mb-4">Save items as drafts when creating listings</p>
        <Link href="/seller/sell" className="text-brand text-sm font-semibold hover:underline">Create a listing →</Link>
      </div>
    </div>
  );
}
