"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

const steps = ["Delivery", "Shipping", "Payment", "Review"];

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "15px",
      color: "#1a1a1a",
      fontFamily: "inherit",
      "::placeholder": { color: "#9ca3af" },
    },
    invalid: { color: "#ef4444" },
  },
};

function CheckoutForm() {
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal">("card");

  const [guestEmail, setGuestEmail] = useState("");
  const [address, setAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    postcode: "",
    phone: "",
  });
  const [shipping, setShipping] = useState<"standard" | "express">("standard");

  const deliveryPrice = shipping === "express" ? 9.99 : cartTotal >= 75 ? 0 : 4.99;
  const totalPrice = cartTotal + deliveryPrice;

  useEffect(() => {
    if (cartItems.length === 0) router.push("/cart");
  }, [cartItems.length, router]);

  if (cartItems.length === 0) return null;

  const buildOrderItems = () =>
    cartItems.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      image: item.product.images?.[0] || "",
      price: item.product.price,
      quantity: item.quantity,
      size: item.size,
      colour: item.colour,
    }));

  const placeOrderWithStripe = async () => {
    if (!stripe || !elements) {
      setError("Stripe is not ready. Please refresh the page.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const intentRes = await fetch("/api/payments/stripe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: totalPrice }),
      });
      const intentData = await intentRes.json();
      if (!intentRes.ok || intentData.error) throw new Error(intentData.error || "Could not initialise payment");

      const cardElement = elements.getElement(CardElement);
      if (!cardElement) throw new Error("Card details not entered");

      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
        intentData.clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: { name: address.fullName },
          },
        }
      );

      if (stripeError) throw new Error(stripeError.message);
      if (paymentIntent?.status !== "succeeded") throw new Error("Payment was not successful");

      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: buildOrderItems(),
          shippingAddress: address,
          paymentMethod: "card",
          itemsPrice: cartTotal,
          deliveryPrice,
          totalPrice,
          isPaid: true,
          paidAt: new Date().toISOString(),
          paymentResult: {
            id: paymentIntent.id,
            status: paymentIntent.status,
            updateTime: new Date().toISOString(),
            emailAddress: user?.email || guestEmail,
          },
          guestEmail: !user ? guestEmail : undefined,
        }),
      });

      const orderJson = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderJson.message || "Failed to create order");

      clearCart();
      router.push(`/order-success?id=${orderJson.data._id}`);
    } catch (err: any) {
      setError(err.message || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const validateDelivery = () => {
    if (!address.fullName.trim()) { setError("Full name is required"); return false; }
    if (!address.address.trim()) { setError("Address is required"); return false; }
    if (!address.city.trim()) { setError("City is required"); return false; }
    if (!address.postcode.trim()) { setError("Postcode is required"); return false; }
    if (!address.phone.trim()) { setError("Phone number is required"); return false; }
    if (!user && !guestEmail.trim()) { setError("Email is required for guest checkout"); return false; }
    if (!user && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      setError("Please enter a valid email address");
      return false;
    }
    setError("");
    return true;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Step indicators */}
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

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-3">

          {/* Step 0 — Delivery Address */}
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Delivery Address</h2>

              {!user && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-800">
                    <Link href="/login" className="font-bold text-brand hover:underline">Sign in</Link> to save your details and track orders, or continue as guest.
                  </p>
                  <input
                    placeholder="Email for order confirmation *"
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full mt-3 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand"
                  />
                </div>
              )}

              <input placeholder="Full Name *" value={address.fullName}
                onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              <input placeholder="Street Address *" value={address.address}
                onChange={(e) => setAddress({ ...address, address: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="City *" value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
                <input placeholder="Postcode *" value={address.postcode}
                  onChange={(e) => setAddress({ ...address, postcode: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              </div>
              <input placeholder="Phone Number *" value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              <button
                onClick={() => { if (validateDelivery()) setStep(1); }}
                className="w-full py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition">
                Continue to Shipping
              </button>
            </div>
          )}

          {/* Step 1 — Shipping Method */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Shipping Method</h2>
              {[
                { id: "standard", label: "Standard Delivery", sub: "3–5 business days", price: cartTotal >= 75 ? "Free" : "£4.99" },
                { id: "express", label: "Express Delivery", sub: "1–2 business days", price: "£9.99" },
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

          {/* Step 2 — Payment Method */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Payment</h2>

              {/* Method selector tabs */}
              <div className="flex gap-3">
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 text-sm font-semibold transition ${
                    paymentMethod === "card" ? "border-brand bg-brand/5 text-brand" : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}>
                  💳 Pay by Card
                </button>
                <button
                  onClick={() => setPaymentMethod("paypal")}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 text-sm font-semibold transition ${
                    paymentMethod === "paypal" ? "border-brand bg-brand/5 text-brand" : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}>
                  🅿️ PayPal
                </button>
              </div>

              {paymentMethod === "card" && (
                <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <p className="text-xs text-gray-500 mb-3">Enter your card details below. Your card is processed securely by Stripe.</p>
                  <CardElement options={CARD_ELEMENT_OPTIONS} />
                </div>
              )}

              {paymentMethod === "paypal" && (
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-700">
                  You'll be prompted to log in to PayPal on the next step to complete your purchase.
                </div>
              )}

              <p className="text-xs text-gray-400 flex items-center gap-1">
                🔒 All payments are encrypted and processed securely
              </p>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Back</button>
                <button onClick={() => { setError(""); setStep(3); }} className="flex-1 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition">Review Order</button>
              </div>
            </div>
          )}

          {/* Step 3 — Review & Place Order */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Review Your Order</h2>

              {cartItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden shrink-0">
                    {item.product.images?.[0] && (
                      <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-xs text-gray-500">
                      {item.colour}{item.colour && item.size && " · "}{item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="font-bold text-brand">£{(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}

              <div className="text-sm text-gray-500 pt-4 border-t space-y-1">
                <p>Deliver to: {address.fullName}, {address.city}, {address.postcode}</p>
                <p>Shipping: {shipping === "express" ? "Express (1–2 days)" : "Standard (3–5 days)"}</p>
                <p>Payment: {paymentMethod === "paypal" ? "PayPal" : "Card (Stripe)"}</p>
                {!user && guestEmail && <p>Confirmation to: {guestEmail}</p>}
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(2)} className="flex-1 py-3 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Back</button>

                {paymentMethod === "card" && (
                  <button
                    onClick={placeOrderWithStripe}
                    disabled={loading || !stripe}
                    className="flex-1 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition disabled:opacity-50">
                    {loading ? "Processing…" : `Pay £${totalPrice.toFixed(2)}`}
                  </button>
                )}
              </div>

              {paymentMethod === "paypal" && (
                <div className="mt-2">
                  <PayPalButtons
                    style={{ layout: "vertical", color: "blue", shape: "rect", label: "pay" }}
                    disabled={loading}
                    createOrder={async () => {
                      setError("");
                      const res = await fetch("/api/payments/paypal/create", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ amount: totalPrice }),
                      });
                      const data = await res.json();
                      if (!res.ok || data.error) throw new Error(data.error || "Could not start PayPal payment");
                      return data.orderID;
                    }}
                    onApprove={async (data) => {
                      setLoading(true);
                      try {
                        const res = await fetch("/api/payments/paypal/capture", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            paypalOrderID: data.orderID,
                            cartData: {
                              items: buildOrderItems(),
                              shippingAddress: address,
                              shipping,
                              cartTotal,
                              deliveryPrice,
                              totalPrice,
                              guestEmail: !user ? guestEmail : undefined,
                            },
                          }),
                        });
                        const json = await res.json();
                        if (!res.ok || json.error) throw new Error(json.error || "Order creation failed");
                        clearCart();
                        router.push(`/order-success?id=${json.orderId}`);
                      } catch (err: any) {
                        setError(err.message || "PayPal payment failed");
                      } finally {
                        setLoading(false);
                      }
                    }}
                    onError={(err) => {
                      setError("PayPal encountered an error. Please try again or use a card.");
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="md:col-span-2 border border-gray-100 rounded-lg p-5 h-fit">
          <h3 className="font-bold mb-4">Your Bag</h3>
          {cartItems.map((item, i) => (
            <div key={i} className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 truncate mr-2">{item.product.name} ×{item.quantity}</span>
              <span className="shrink-0">£{(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t mt-4 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span><span>£{cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Delivery</span>
              <span>{deliveryPrice === 0 ? "Free" : `£${deliveryPrice.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-bold text-base pt-2 border-t">
              <span>Total</span><span>£{totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const paypalClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "";

  return (
    <PayPalScriptProvider options={{ clientId: paypalClientId, currency: "GBP" }}>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </PayPalScriptProvider>
  );
}
