import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/lib/models/User";
import { requireAdmin, handleAuthError, apiError } from "@/lib/middleware";

interface RouteParams {
  params: { id: string };
}

// PATCH /api/users/:id/role — admin only, toggle role
export async function PATCH(
  request: Request,
  { params }: RouteParams
) {
  try {
    const currentUser = await requireAdmin(request);
    await connectDB();

    const targetUser = await User.findById(params.id);

    if (!targetUser) {
      return apiError("User not found", 404);
    }

    // Prevent demoting yourself
    if (targetUser._id.toString() === currentUser._id.toString()) {
      return apiError("Cannot change your own role", 400);
    }

    // Toggle role between user and admin
    targetUser.role = targetUser.role === "admin" ? "user" : "admin";
    await targetUser.save();

    return NextResponse.json({
      success: true,
      data: {
        _id: targetUser._id,
        name: targetUser.name,
        email: targetUser.email,
        role: targetUser.role,
      },
    });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}
