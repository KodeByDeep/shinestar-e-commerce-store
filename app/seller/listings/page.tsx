"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { IProduct } from "@/types";

export default function ActiveListingsPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then((d) => { setProducts(d.data || []); setLoading(false); });
  }, []);

  const filtered = filter === "all" ? products : filter === "active" ? products.filter((p) => p.stock > 0) : products.filter((p) => p.stock === 0);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this listing?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    setProducts(products.filter((p) => p._id !== id));
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div></div>;

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Active Listings</h2>
          <p className="text-sm text-gray-500 mt-1">{products.length} total products</p>
        </div>
        <Link href="/seller/sell" className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition text-sm">
          + New Listing
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[{ key: "all", label: "All" }, { key: "active", label: "Active" }, { key: "outofstock", label: "Out of Stock" }].map((f) => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${filter === f.key ? "bg-brand text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Products list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <p className="text-gray-500">No listings found</p>
          <Link href="/seller/sell" className="text-brand text-sm font-medium mt-2 inline-block hover:underline">Create your first listing →</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((product) => (
            <div key={product._id} className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col sm:flex-row gap-4 hover:shadow-sm transition">
              {/* Image */}
              <div className="w-full sm:w-20 h-32 sm:h-20 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                {product.images?.[0] ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No image</div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{product.category} • SKU: {product._id.slice(0, 8)}</p>
                  </div>
                  <p className="text-lg font-bold text-brand shrink-0">£{product.price.toFixed(2)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${product.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>
                  <span className="text-xs text-gray-400">⭐ {product.rating} ({product.numReviews} reviews)</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex sm:flex-col gap-2 shrink-0">
                <Link href={`/admin/products/${product._id}/edit`}
                  className="px-3 py-1.5 text-xs font-medium text-brand border border-brand/20 rounded-lg hover:bg-brand/5 transition text-center">
                  Edit
                </Link>
                <button onClick={() => handleDelete(product._id)}
                  className="px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
