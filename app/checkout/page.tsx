"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const steps = ["Delivery", "Shipping", "Payment", "Review"];

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [guestEmail, setGuestEmail] = useState("");
  const [address, setAddress] = useState({ fullName: "", address: "", city: "", postcode: "", phone: "" });
  const [shipping, setShipping] = useState<"standard" | "express">("standard");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });

  const deliveryPrice = shipping === "express" ? 9.99 : cartTotal >= 75 ? 0 : 4.99;
  const totalPrice = cartTotal + deliveryPrice;

  if (cartItems.length === 0) {
    router.push("/cart");
    return null;
  }

  const placeOrder = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            product: item.product._id,
            name: item.product.name,
            image: item.product.images?.[0] || "",
            price: item.product.price,
            quantity: item.quantity,
            size: item.size,
            colour: item.colour,
          })),
          shippingAddress: address,
          paymentMethod: "card",
          itemsPrice: cartTotal,
          deliveryPrice,
          totalPrice,
          guestEmail: !user ? guestEmail : undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      clearCart();
      router.push(`/order-success?id=${json.data._id}`);
    } catch (err: any) {
      setError(err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Steps */}
      <div className="flex items-center justify-center gap-2 mb-10">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              i < step ? "bg-green-500 text-white" : i === step ? "bg-brand text-white" : "bg-gray-200 text-gray-500"
            }`}>
              {i < step ? "✓" : i + 1}
            </div>
            <span className={`text-sm ${i === step ? "font-semibold text-gray-900" : "text-gray-400"}`}>{s}</span>
            {i < steps.length - 1 && <span className="text-gray-300 mx-1">›</span>}
          </div>
        ))}
      </div>

      {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Main content */}
        <div className="md:col-span-3">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Delivery Address</h2>

              {/* Guest sign-in prompt */}
              {!user && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-800">
                    <Link href="/login" className="font-bold text-brand hover:underline">Sign in</Link> to save your details and track orders, or continue as guest.
                  </p>
                  <input placeholder="Email for order confirmation" type="email" value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full mt-3 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
                </div>
              )}

              <input placeholder="Full Name" value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              <input placeholder="Address" value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
                <input placeholder="Postcode" value={address.postcode} onChange={(e) => setAddress({ ...address, postcode: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              </div>
              <input placeholder="Phone Number" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              <button onClick={() => setStep(1)} className="w-full py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition">
                Continue to Shipping
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Shipping Method</h2>
              {[
                { id: "standard", label: "Standard Delivery", sub: "3-5 business days", price: "£4.99" },
                { id: "express", label: "Express Delivery", sub: "1-2 business days", price: "£9.99" },
              ].map((opt) => (
                <label key={opt.id} className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition ${
                  shipping === opt.id ? "border-brand bg-brand/5" : "border-gray-200"
                }`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" checked={shipping === opt.id as any}
                      onChange={() => setShipping(opt.id as any)} className="accent-brand" />
                    <div>
                      <p className="text-sm font-medium">{opt.label}</p>
                      <p className="text-xs text-gray-500">{opt.sub}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold">{opt.price}</span>
                </label>
              ))}
              <div className="flex gap-3">
                <button onClick={() => setStep(0)} className="flex-1 py-3 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Back</button>
                <button onClick={() => setStep(2)} className="flex-1 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition">Continue to Payment</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Payment Details</h2>
              <input placeholder="Card Number" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              <input placeholder="Name on Card" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
                <input placeholder="CVV" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              </div>
              <p className="text-xs text-gray-400 flex items-center gap-1">🔒 Secured with 256-bit SSL encryption</p>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Back</button>
                <button onClick={() => setStep(3)} className="flex-1 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition">Review Order</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Review Your Order</h2>
              {cartItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                    {item.product.images?.[0] && <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-xs text-gray-500">{item.colour}{item.colour && item.size && " · "}{item.size} · Qty {item.quantity}</p>
                  </div>
                  <span className="font-bold text-brand">£{(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="text-sm text-gray-500 pt-4 border-t space-y-1">
                <p>Deliver to: {address.fullName}, {address.city}, {address.postcode}</p>
                <p>Shipping: {shipping === "express" ? "Express (1-2 days)" : "Standard (3-5 days)"}</p>
                {!user && guestEmail && <p>Confirmation to: {guestEmail}</p>}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-3 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Back</button>
                <button onClick={placeOrder} disabled={loading}
                  className="flex-1 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition disabled:opacity-50">
                  {loading ? "Placing..." : `Place Order · £${totalPrice.toFixed(2)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar summary */}
        <div className="md:col-span-2 border border-gray-100 rounded-lg p-5 h-fit">
          <h3 className="font-bold mb-4">Your Bag</h3>
          {cartItems.map((item, i) => (
            <div key={i} className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">{item.product.name} ×{item.quantity}</span>
              <span>£{(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t mt-4 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>£{cartTotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-500"><span>Delivery</span><span>{deliveryPrice === 0 ? "Free" : `£${deliveryPrice.toFixed(2)}`}</span></div>
            <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>£{totalPrice.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
