"use client";

import Link from "next/link";
import { useState } from "react";
import type { IProduct } from "@/types";

interface Props {
  product: IProduct;
}

export default function ProductCard({ product }: Props) {
  const [imgError, setImgError] = useState(false);
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  // Simulate "sold" count from reviews
  const soldCount = product.numReviews * 12;
  const isBestseller = product.rating >= 4.7 && product.numReviews > 100;

  return (
    <Link href={`/products/${product._id}`} className="group block">
      {/* Image */}
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 mb-2.5">
        {product.images?.[0] && !imgError ? (
          <img
            src={product.images[0]}
            alt={product.name}
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <div className="text-center">
              <span className="text-3xl block mb-1">📷</span>
              <span className="text-gray-400 text-[10px]">No image</span>
            </div>
          </div>
        )}

        {/* Discount badge */}
        {discountPercent > 0 && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-brand text-white text-[10px] font-bold rounded">
            -{discountPercent}%
          </span>
        )}

        {/* NEW badge */}
        {product.badge === "NEW" && !discountPercent && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-green-600 text-white text-[10px] font-bold rounded">
            NEW
          </span>
        )}

        {/* Wishlist */}
        <button onClick={(e) => { e.preventDefault(); }}
          className="absolute top-2 right-2 w-7 h-7 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white">
          <svg className="w-3.5 h-3.5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Quick add button */}
        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={(e) => { e.preventDefault(); }}
            className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand hover:text-white transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Info */}
      <div>
        {/* Bestseller tag */}
        {isBestseller && (
          <div className="flex items-center gap-1 mb-1">
            <span className="px-1.5 py-0.5 bg-orange-500 text-white text-[9px] font-bold rounded">
              Bestseller
            </span>
            <span className="text-[10px] text-gray-400">
              in {product.category}
            </span>
          </div>
        )}

        {/* Product name */}
        <h3 className="text-xs text-gray-700 mb-1 line-clamp-2 leading-relaxed group-hover:text-brand transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-1.5">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className={`w-2.5 h-2.5 ${star <= Math.round(product.rating) ? "text-yellow-400" : "text-gray-200"}`}
                fill="currentColor" viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-[10px] text-gray-400">({product.numReviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-sm font-bold text-brand">£{product.price.toFixed(2)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-[11px] text-gray-400 line-through">£{product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        {/* Sold count */}
        <p className="text-[10px] text-gray-400">
          {soldCount > 1000 ? `${(soldCount / 1000).toFixed(1)}k` : soldCount}+ sold
        </p>

        {/* Low stock warning */}
        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-[10px] text-red-500 font-medium mt-0.5">Almost sold out!</p>
        )}
      </div>
    </Link>
  );
}
