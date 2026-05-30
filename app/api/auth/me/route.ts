import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/middleware";
import { handleAuthError, apiError } from "@/lib/middleware";

// GET /api/auth/me — return current user data
export async function GET(request: Request) {
  try {
    const user = await requireAuth(request);

    return NextResponse.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}

// DELETE /api/auth/me — logout (clear the token cookie)
export async function DELETE() {
  try {
    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully",
    });

    // Clear the token cookie by setting maxAge to 0
    response.cookies.set({
      name: "token",
      value: "",
      httpOnly: true,
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return apiError(message, 500);
  }
}
