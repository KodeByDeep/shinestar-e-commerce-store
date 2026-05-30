import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/lib/models/User";
import { requireAdmin, handleAuthError } from "@/lib/middleware";

// GET /api/users — admin only, get all users
export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    await connectDB();

    const users = await User.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}
