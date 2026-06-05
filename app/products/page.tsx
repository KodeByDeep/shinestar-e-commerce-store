"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import type { IProduct } from "@/types";

const categories = ["All", "Jewellery", "Hair Accessories", "Clothing"];
const sizes = ["XS", "S", "M", "L", "XL", "One Size"];
const sortOptions = [
  { label: "Most Popular", value: "popular" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
];

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const activeCategory = searchParams.get("category") || "All";
  const activeSort = searchParams.get("sort") || "popular";
  const maxPrice = searchParams.get("maxPrice") || "200";
  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const params = new URLSearchParams();
      if (activeCategory !== "All") params.set("category", activeCategory);
      params.set("sort", activeSort);
      if (Number(maxPrice) < 200) params.set("maxPrice", maxPrice);
      if (searchQuery) params.set("search", searchQuery);

      const res = await fetch(`/api/products?${params.toString()}`);
      const json = await res.json();
      setProducts(json.data || []);
      setLoading(false);
    };
    fetchProducts();
  }, [activeCategory, activeSort, maxPrice, searchQuery]);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "All" || value === "200" || value === "popular") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/products?${params.toString()}`);
  };

  const title = searchQuery
    ? `Search results for "${searchQuery}"`
    : activeCategory === "All" ? "All Products" : activeCategory;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-sm text-gray-500">{products.length} products</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 border rounded-full text-sm transition ${
              showFilters ? "border-brand text-brand" : "border-gray-200 text-gray-600"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
          </button>
          <select
            value={activeSort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        {showFilters && (
          <aside className="w-48 shrink-0 space-y-6">
            {/* Category */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Category</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={activeCategory === cat}
                      onChange={() => updateParam("category", cat)}
                      className="accent-brand"
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Max Price: £{maxPrice}</h3>
              <input
                type="range"
                min="10"
                max="200"
                value={maxPrice}
                onChange={(e) => updateParam("maxPrice", e.target.value)}
                className="w-full accent-brand"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>£10</span><span>£200</span>
              </div>
            </div>

            {/* Size */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Size</h3>
              <div className="flex flex-wrap gap-1.5">
                {sizes.map((size) => (
                  <span key={size} className="px-2 py-1 border border-gray-200 rounded text-xs text-gray-600">
                    {size}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => router.push("/products")}
              className="text-sm text-brand hover:underline"
            >
              Clear all
            </button>
          </aside>
        )}

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div>
            </div>
          ) : products.length === 0 ? (
            <p className="text-center text-gray-500 py-20">No products found.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
