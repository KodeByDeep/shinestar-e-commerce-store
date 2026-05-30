"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [tab, setTab] = useState<"signin" | "register">("signin");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await login("admin@shinestar.com", "admin123");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-brand mx-auto flex items-center justify-center mb-4">
            <span className="text-white text-lg">✦</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome to ShineStar</h1>
          <p className="text-sm text-gray-500 mt-1">Sign in or create an account</p>
        </div>

        {/* Tabs */}
        <div className="flex border border-gray-200 rounded-full p-1 mb-6">
          <button
            onClick={() => setTab("signin")}
            className={`flex-1 py-2 text-sm font-medium rounded-full transition ${
              tab === "signin" ? "bg-gray-100 text-gray-900" : "text-gray-500"
            }`}
          >
            Sign In
          </button>
          <Link
            href="/register"
            className="flex-1 py-2 text-sm font-medium rounded-full text-center text-gray-500 hover:text-gray-900 transition"
          >
            Create Account
          </Link>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">{error}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
          </div>

          <Link href="#" className="text-sm text-brand hover:underline block">Forgot your password?</Link>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <button type="button" onClick={handleDemoLogin}
            className="w-full text-sm text-gray-500 hover:text-brand transition">
            Sign in as Admin (demo)
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400 mb-3">or</p>
          <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-brand border border-gray-200 rounded-lg px-6 py-2.5 inline-block transition">
            Continue as Guest
          </Link>
        </div>
      </div>
    </div>
  );
}
