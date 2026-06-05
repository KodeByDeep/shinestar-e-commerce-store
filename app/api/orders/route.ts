import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/lib/models/Order";
import { requireAdmin, handleAuthError, apiError } from "@/lib/middleware";
import { getUserFromRequest } from "@/lib/auth";

// GET /api/orders — admin only, get all orders
export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    await connectDB();

    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}

// POST /api/orders — create order (auth optional for guest checkout)
export async function POST(request: Request) {
  try {
    const user = await getUserFromRequest(request);
    await connectDB();

    const {
      items,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      deliveryPrice,
      totalPrice,
      guestEmail,
      isPaid,
      paidAt,
      paymentResult,
    } = await request.json();

    // Validate items not empty
    if (!items || !Array.isArray(items) || items.length === 0) {
      return apiError("Order must contain at least one item", 400);
    }

    // Validate shipping address
    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.address ||
        !shippingAddress.city || !shippingAddress.postcode || !shippingAddress.phone) {
      return apiError("Complete shipping address is required", 400);
    }

    // Validate prices are positive numbers
    if (!totalPrice || totalPrice <= 0 || !itemsPrice || itemsPrice <= 0) {
      return apiError("Invalid order total", 400);
    }

    // Sanitize items - only allow expected fields
    const sanitizedItems = items.map((item: any) => ({
      product: String(item.product || ""),
      name: String(item.name || "").slice(0, 200),
      image: String(item.image || "").slice(0, 500),
      price: Math.max(0, Number(item.price) || 0),
      quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
      size: String(item.size || "").slice(0, 20),
      colour: String(item.colour || "").slice(0, 50),
    }));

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
      paymentMethod: ["card", "paypal"].includes(paymentMethod) ? paymentMethod : "card",
      itemsPrice: Math.max(0, Number(itemsPrice)),
      deliveryPrice: Math.max(0, Number(deliveryPrice)),
      totalPrice: Math.max(0, Number(totalPrice)),
      ...(isPaid && { isPaid: true, paidAt: paidAt ? new Date(paidAt) : new Date() }),
      ...(paymentResult && { paymentResult }),
      ...(guestEmail && { guestEmail: String(guestEmail).slice(0, 100) }),
    });

    return NextResponse.json(
      { success: true, data: order },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return apiError(message, 500);
  }
}
