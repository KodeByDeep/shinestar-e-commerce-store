import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import type { IUserDocument } from "@/lib/models/User";

/**
 * Helper for consistent error responses.
 */
export function apiError(message: string, status: number): NextResponse {
  return NextResponse.json({ success: false, message }, { status });
}

/**
 * Require authentication.
 * Throws an error (returns NextResponse) if user is not logged in.
 */
export async function requireAuth(
  request: Request
): Promise<IUserDocument> {
  const user = await getUserFromRequest(request);

  if (!user) {
    throw new AuthError("Not authorised", 401);
  }

  return user;
}

/**
 * Require admin role.
 * Throws an error if user is not logged in or not an admin.
 */
export async function requireAdmin(
  request: Request
): Promise<IUserDocument> {
  const user = await requireAuth(request);

  if (user.role !== "admin") {
    throw new AuthError("Not authorised as admin", 403);
  }

  return user;
}

/**
 * Custom error class that carries an HTTP status code.
 * Used by requireAuth and requireAdmin to signal auth failures.
 */
export class AuthError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = "AuthError";
  }
}

/**
 * Wraps an API handler to catch AuthError and return proper responses.
 * Use this in route handlers to avoid repetitive try/catch.
 */
export function handleAuthError(error: unknown): NextResponse {
  if (error instanceof AuthError) {
    return apiError(error.message, error.status);
  }

  const message =
    error instanceof Error ? error.message : "Internal server error";
  return apiError(message, 500);
}
