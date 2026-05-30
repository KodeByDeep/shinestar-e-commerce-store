"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import type { IProduct } from "@/types";

export default function ProductDetail({ product }: { product: IProduct }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");
  const [selectedColour, setSelectedColour] = useState(product.colours?.[0]?.name || "");
  const [quantity, setQuantity] = useState(1);

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColour);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize, selectedColour);
    router.push("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Back link */}
      <button onClick={() => router.back()} className="text-sm text-gray-500 hover:text-brand mb-6 flex items-center gap-1">
        ← Back to products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="aspect-[4/5] relative rounded-xl overflow-hidden bg-gray-100">
          {product.images?.[0] ? (
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="50vw" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{product.category}</p>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-500">{product.rating} ({product.numReviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-brand">£{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-lg text-gray-400 line-through">£{product.originalPrice}</span>
            )}
            {discountPercent > 0 && (
              <span className="px-2 py-0.5 bg-brand/10 text-brand text-xs font-bold rounded">{discountPercent}% OFF</span>
            )}
          </div>

          {/* Colour */}
          {product.colours?.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Colour: <span className="text-gray-500">{selectedColour}</span></p>
              <div className="flex gap-2">
                {product.colours.map((c) => (
                  <button key={c.name} onClick={() => setSelectedColour(c.name)} title={c.name}
                    className={`w-8 h-8 rounded-full border-2 transition ${selectedColour === c.name ? "border-brand scale-110" : "border-gray-200"}`}
                    style={{ backgroundColor: c.hex }} />
                ))}
              </div>
            </div>
          )}

          {/* Size */}
          {product.sizes?.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Size: <span className="text-gray-500">{selectedSize}</span></p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button key={size} onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md text-sm transition ${
                      selectedSize === size ? "border-brand bg-brand text-white" : "border-gray-200 hover:border-gray-400"
                    }`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Quantity</span>
            <div className="flex items-center border border-gray-200 rounded-md">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 text-gray-500 hover:text-brand">−</button>
              <span className="px-3 py-2 text-sm font-medium min-w-[2rem] text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 text-gray-500 hover:text-brand">+</button>
            </div>
            <span className="text-sm text-gray-400">{product.stock} left</span>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button onClick={handleAddToCart} disabled={product.stock === 0}
              className="flex-1 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition disabled:opacity-50">
              Add to Bag
            </button>
            <button onClick={handleBuyNow} disabled={product.stock === 0}
              className="flex-1 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              Buy Now
            </button>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed pt-4 border-t">{product.description}</p>

          {/* Trust info */}
          <div className="space-y-3 pt-4 border-t">
            {[
              { icon: "🚚", text: "Free delivery on orders over £75", sub: "Standard 3-5 days. Express 1-2 days (£9.99)" },
              { icon: "↩️", text: "30-day free returns", sub: "Easy returns via our online portal" },
              { icon: "✓", text: "Authenticity guaranteed", sub: "All jewellery is hallmarked and certified" },
            ].map((item) => (
              <div key={item.text} className="flex items-start gap-3">
                <span className="text-lg">{item.icon}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.text}</p>
                  <p className="text-xs text-gray-500">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
