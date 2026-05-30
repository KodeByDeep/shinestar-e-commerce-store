import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/lib/models/Order";
import { requireAdmin, handleAuthError, apiError } from "@/lib/middleware";
import type { OrderStatus } from "@/types";

interface RouteParams {
  params: { id: string };
}

// Valid status transitions (state machine)
const validTransitions: Record<OrderStatus, OrderStatus[]> = {
  pending: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered", "cancelled"],
  delivered: [], // final state
  cancelled: [], // final state
};

// PATCH /api/orders/:id/status — admin only
export async function PATCH(
  request: Request,
  { params }: RouteParams
) {
  try {
    await requireAdmin(request);
    await connectDB();

    const order = await Order.findById(params.id);

    if (!order) {
      return apiError("Order not found", 404);
    }

    const { status } = (await request.json()) as { status: OrderStatus };

    // Validate status transition
    const currentStatus = order.status as OrderStatus;
    const allowed = validTransitions[currentStatus];

    if (!allowed.includes(status)) {
      return apiError(
        `Cannot transition from "${currentStatus}" to "${status}"`,
        400
      );
    }

    // Update status
    order.status = status;

    // If delivered, set delivery fields
    if (status === "delivered") {
      order.isDelivered = true;
      order.deliveredAt = new Date();
    }

    const updated = await order.save();

    return NextResponse.json({ success: true, data: updated });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}
