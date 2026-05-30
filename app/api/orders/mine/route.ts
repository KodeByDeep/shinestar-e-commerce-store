import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/lib/models/Order";
import { requireAuth, handleAuthError } from "@/lib/middleware";

// GET /api/orders/mine — get current user's orders
export async function GET(request: Request) {
  try {
    const user = await requireAuth(request);
    await connectDB();

    const orders = await Order.find({ user: user._id }).sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      data: orders,
    });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}
