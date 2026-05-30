import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/lib/models/Order";
import { requireAuth, handleAuthError, apiError } from "@/lib/middleware";

interface RouteParams {
  params: { id: string };
}

// GET /api/orders/:id — auth required, owner or admin
export async function GET(
  request: Request,
  { params }: RouteParams
) {
  try {
    const user = await requireAuth(request);
    await connectDB();

    const order = await Order.findById(params.id).populate(
      "user",
      "name email"
    );

    if (!order) {
      return apiError("Order not found", 404);
    }

    // Check order belongs to user OR user is admin
    if (
      order.user._id.toString() !== user._id.toString() &&
      user.role !== "admin"
    ) {
      return apiError("Not authorised to view this order", 403);
    }

    return NextResponse.json({ success: true, data: order });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}
