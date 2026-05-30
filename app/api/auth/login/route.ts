import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/lib/models/User";
import { signToken } from "@/lib/auth";
import { apiError } from "@/lib/middleware";
import { authLimiter, getClientIP } from "@/lib/rateLimit";

export async function POST(request: Request) {
  try {
    // Rate limiting
    const ip = getClientIP(request);
    const { allowed } = authLimiter(ip);
    if (!allowed) {
      return apiError("Too many login attempts. Try again in 15 minutes.", 429);
    }

    await connectDB();

    const { email, password } = await request.json();

    if (!email || !password) {
      return apiError("Email and password are required", 400);
    }

    // Find user by email with password field included
    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password"
    );

    if (!user) {
      return apiError("Invalid credentials", 401);
    }

    // Compare entered password with hashed password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return apiError("Invalid credentials", 401);
    }

    // Sign token
    const token = signToken(user._id.toString());

    // Build response
    const response = NextResponse.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

    // Set httpOnly cookie
    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 24 * 60 * 60, // 30 days in seconds
    });

    return response;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return apiError(message, 500);
  }
}
