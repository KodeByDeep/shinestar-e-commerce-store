import { NextResponse } from "next/server";

const COOKIE_NAME = "token";

export async function POST() {
  const response = NextResponse.json({ success: true, message: "Logged out" });

  // Clear the auth cookie
  response.cookies.set({
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });

  return response;
}
