import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import { requireAdmin, handleAuthError, apiError } from "@/lib/middleware";

interface RouteParams {
  params: { id: string };
}

// GET /api/products/:id — public
export async function GET(
  _request: Request,
  { params }: RouteParams
) {
  try {
    await connectDB();
    const product = await Product.findById(params.id);

    if (!product) {
      return apiError("Product not found", 404);
    }

    return NextResponse.json({ success: true, data: product });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return apiError(message, 500);
  }
}

// PUT /api/products/:id — admin only
export async function PUT(
  request: Request,
  { params }: RouteParams
) {
  try {
    await requireAdmin(request);
    await connectDB();

    const body = await request.json();
    const product = await Product.findById(params.id);

    if (!product) {
      return apiError("Product not found", 404);
    }

    const allowed = ["name", "description", "price", "comparePrice", "images", "category", "stock", "sizes", "colours", "brand", "isActive"];
    for (const key of allowed) {
      if (key in body) (product as any)[key] = body[key];
    }
    const updated = await product.save();

    return NextResponse.json({ success: true, data: updated });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}

// DELETE /api/products/:id — admin only
export async function DELETE(
  request: Request,
  { params }: RouteParams
) {
  try {
    await requireAdmin(request);
    await connectDB();

    const product = await Product.findById(params.id);

    if (!product) {
      return apiError("Product not found", 404);
    }

    await product.deleteOne();

    return NextResponse.json({
      success: true,
      message: "Product removed successfully",
    });
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}
