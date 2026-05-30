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
      return apiError("Too many attempts. Try again in 15 minutes.", 429);
    }

    await connectDB();

    const { name, email, password } = await request.json();

    // Validate all fields exist
    if (!name || !email || !password) {
      return apiError("All fields are required", 400);
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return apiError("Please provide a valid email", 400);
    }

    // Validate password length
    if (password.length < 6) {
      return apiError("Password must be at least 6 characters", 400);
    }

    // Check if user already exists
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return apiError("User already exists", 400);
    }

    // Create user
    const user = await User.create({ name, email, password });

    // Sign token
    const token = signToken(user._id.toString());

    // Build response with httpOnly cookie
    const response = NextResponse.json(
      {
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );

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
