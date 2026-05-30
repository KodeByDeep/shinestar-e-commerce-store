/**
 * Simple in-memory rate limiter for API routes.
 * In production, use Redis-based rate limiting instead.
 */

const requests = new Map<string, { count: number; resetTime: number }>();

interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  max: number; // Max requests per window
}

export function rateLimit(config: RateLimitConfig) {
  return function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
    const now = Date.now();
    const record = requests.get(ip);

    // Clean up expired entries periodically
    if (requests.size > 10000) {
      requests.forEach((val, key) => {
        if (now > val.resetTime) requests.delete(key);
      });
    }

    if (!record || now > record.resetTime) {
      requests.set(ip, { count: 1, resetTime: now + config.windowMs });
      return { allowed: true, remaining: config.max - 1 };
    }

    if (record.count >= config.max) {
      return { allowed: false, remaining: 0 };
    }

    record.count++;
    return { allowed: true, remaining: config.max - record.count };
  };
}

// Auth routes: 10 attempts per 15 minutes
export const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

// General API: 100 requests per minute
export const apiLimiter = rateLimit({ windowMs: 60 * 1000, max: 100 });

/**
 * Get client IP from request headers
 */
export function getClientIP(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}
