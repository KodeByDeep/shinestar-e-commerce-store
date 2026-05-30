import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import User, { IUserDocument } from "@/lib/models/User";

const JWT_SECRET = process.env.JWT_SECRET!;

/**
 * Sign a JWT token with the user's ID.
 * Expires in 30 days.
 */
export function signToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "30d" });
}

/**
 * Verify a JWT token and return the payload.
 * Returns null if the token is invalid or expired.
 */
export function verifyToken(token: string): { userId: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    return decoded;
  } catch {
    return null;
  }
}

/**
 * Extract the token from the request.
 * Checks Authorization header (Bearer token) first,
 * then falls back to the "token" cookie.
 */
export function getTokenFromRequest(request: Request): string | null {
  // Check Authorization header
  const authHeader = request.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }

  // Check cookies
  const cookieHeader = request.headers.get("cookie");
  if (cookieHeader) {
    const cookies = cookieHeader.split(";").reduce(
      (acc, cookie) => {
        const [key, value] = cookie.trim().split("=");
        acc[key] = value;
        return acc;
      },
      {} as Record<string, string>
    );

    if (cookies.token) {
      return cookies.token;
    }
  }

  return null;
}

/**
 * Get the authenticated user from the request.
 * Returns the user document or null if not authenticated.
 */
export async function getUserFromRequest(
  request: Request
): Promise<IUserDocument | null> {
  const token = getTokenFromRequest(request);
  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  await connectDB();
  const user = await User.findById(payload.userId);
  return user;
}
