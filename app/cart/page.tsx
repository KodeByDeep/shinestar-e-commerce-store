"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const deliveryPrice = cartTotal >= 75 ? 0 : 4.99;
  const total = cartTotal + deliveryPrice;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Your bag is empty</h1>
        <Link href="/products" className="text-brand hover:underline">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Shopping Bag ({cartItems.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item, i) => (
            <div key={`${item.product._id}-${item.size}-${item.colour}-${i}`}
              className="flex gap-4 p-4 border border-gray-100 rounded-lg">
              <div className="w-20 h-24 relative rounded overflow-hidden bg-gray-100 shrink-0">
                {item.product.images?.[0] && (
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between">
                  <div>
                    <p className="text-xs text-gray-400">{item.product.category}</p>
                    <h3 className="text-sm font-medium text-gray-900">{item.product.name}</h3>
                    <p className="text-xs text-gray-500">{item.colour}{item.colour && item.size && " · "}{item.size}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.product._id, item.size, item.colour)}
                    className="text-gray-400 hover:text-red-500 transition">×</button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-gray-200 rounded">
                    <button onClick={() => updateQuantity(item.product._id, item.size, item.colour, item.quantity - 1)}
                      className="px-2 py-1 text-sm text-gray-500 hover:text-brand">−</button>
                    <span className="px-2 py-1 text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product._id, item.size, item.colour, item.quantity + 1)}
                      className="px-2 py-1 text-sm text-gray-500 hover:text-brand">+</button>
                  </div>
                  <span className="text-sm font-bold text-gray-900">£{(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="border border-gray-100 rounded-lg p-6 h-fit">
          <h2 className="font-bold text-lg mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span>£{cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Delivery</span>
              <span>{deliveryPrice === 0 ? "Free" : `£${deliveryPrice.toFixed(2)}`}</span>
            </div>
            {deliveryPrice > 0 && (
              <p className="text-xs text-gray-400">Spend £{(75 - cartTotal).toFixed(0)} more for free delivery</p>
            )}
            <div className="flex justify-between font-bold text-base pt-3 border-t">
              <span>Total</span>
              <span>£{total.toFixed(2)}</span>
            </div>
          </div>
          <Link href="/checkout"
            className="block w-full mt-6 py-3 bg-brand text-white text-center font-semibold rounded-lg hover:bg-brand-dark transition">
            Checkout
          </Link>
          <Link href="/products" className="block text-center text-sm text-gray-500 hover:text-brand mt-3">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
