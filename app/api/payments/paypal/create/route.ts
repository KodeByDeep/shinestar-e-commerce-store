import { NextResponse } from "next/server";
import { createPayPalOrder } from "@/lib/paypal";

export async function POST(request: Request) {
  try {
    if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
      return NextResponse.json({ error: "PayPal is not configured" }, { status: 503 });
    }

    const { amount } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const order = await createPayPalOrder(Number(amount));

    if (!order.id) {
      return NextResponse.json({ error: "Failed to create PayPal order" }, { status: 500 });
    }

    return NextResponse.json({ orderID: order.id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "PayPal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
