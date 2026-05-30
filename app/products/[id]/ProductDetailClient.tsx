"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { IProduct } from "@/types";

export default function ProductDetailClient({ product }: { product: IProduct }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");
  const [selectedColour, setSelectedColour] = useState(product.colours?.[0]?.name || "");

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColour);
    router.push("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={product.images?.[0] || "/placeholder.png"}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-4">
          {product.badge && (
            <span className="inline-block px-3 py-1 bg-brand text-white text-xs font-medium rounded">
              {product.badge}
            </span>
          )}
          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-sm text-gray-500">{product.category}</p>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-brand">£{product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-lg text-gray-400 line-through">£{product.originalPrice}</span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <span className="text-yellow-500">★</span>
            <span className="font-medium">{product.rating}</span>
            <span className="text-gray-400">({product.numReviews} reviews)</span>
          </div>

          <p className="text-gray-600">{product.description}</p>

          {product.sizes?.length > 0 && (
            <div>
              <label className="block text-sm font-medium mb-2">Size</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button key={size} onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded text-sm transition ${
                      selectedSize === size ? "bg-brand text-white border-brand" : "hover:border-brand"
                    }`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.colours?.length > 0 && (
            <div>
              <label className="block text-sm font-medium mb-2">Colour</label>
              <div className="flex gap-2">
                {product.colours.map((c) => (
                  <button key={c.name} onClick={() => setSelectedColour(c.name)} title={c.name}
                    className={`w-8 h-8 rounded-full border-2 transition ${
                      selectedColour === c.name ? "border-brand scale-110" : "border-gray-300"
                    }`}
                    style={{ backgroundColor: c.hex }} />
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="flex items-center gap-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100">-</button>
              <span className="font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100">+</button>
            </div>
          </div>

          <p className={`text-sm ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          <button onClick={handleAddToCart} disabled={product.stock === 0}
            className="w-full py-3 bg-brand text-white rounded-lg font-medium hover:bg-brand-dark transition disabled:opacity-50">
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
