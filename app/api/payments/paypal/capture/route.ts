import { NextResponse } from "next/server";
import { capturePayPalOrder } from "@/lib/paypal";
import connectDB from "@/lib/db";
import Order from "@/lib/models/Order";
import { getUserFromRequest } from "@/lib/auth";
import { apiError } from "@/lib/middleware";

export async function POST(request: Request) {
  try {
    if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
      return NextResponse.json({ error: "PayPal is not configured" }, { status: 503 });
    }

    const { paypalOrderID, cartData } = await request.json();

    if (!paypalOrderID) {
      return apiError("Missing PayPal order ID", 400);
    }

    // Capture the PayPal payment
    const capture = await capturePayPalOrder(paypalOrderID);

    if (capture.status !== "COMPLETED") {
      return apiError("PayPal payment was not completed", 400);
    }

    const user = await getUserFromRequest(request);
    await connectDB();

    const { items, shippingAddress, shipping, cartTotal, deliveryPrice, totalPrice, guestEmail } = cartData;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return apiError("Order must contain at least one item", 400);
    }

    const sanitizedItems = items.map((item: any) => ({
      product: String(item.product || ""),
      name: String(item.name || "").slice(0, 200),
      image: String(item.image || "").slice(0, 500),
      price: Math.max(0, Number(item.price) || 0),
      quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
      size: String(item.size || "").slice(0, 20),
      colour: String(item.colour || "").slice(0, 50),
    }));

    const captureUnit = capture.purchase_units?.[0]?.payments?.captures?.[0];

    const order = await Order.create({
      user: user?._id || null,
      items: sanitizedItems,
      shippingAddress: {
        fullName: String(shippingAddress.fullName).slice(0, 100),
        address: String(shippingAddress.address).slice(0, 200),
        city: String(shippingAddress.city).slice(0, 100),
        postcode: String(shippingAddress.postcode).slice(0, 20),
        phone: String(shippingAddress.phone).slice(0, 20),
      },
      paymentMethod: "paypal",
      itemsPrice: Math.max(0, Number(cartTotal)),
      deliveryPrice: Math.max(0, Number(deliveryPrice)),
      totalPrice: Math.max(0, Number(totalPrice)),
      isPaid: true,
      paidAt: new Date(),
      paymentResult: {
        id: captureUnit?.id || paypalOrderID,
        status: capture.status,
        updateTime: captureUnit?.update_time || new Date().toISOString(),
        emailAddress: capture.payer?.email_address || "",
      },
      ...(guestEmail && { guestEmail: String(guestEmail).slice(0, 100) }),
    });

    return NextResponse.json({ success: true, orderId: order._id }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
