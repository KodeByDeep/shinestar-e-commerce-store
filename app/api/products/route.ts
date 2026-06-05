import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import { requireAdmin, handleAuthError, apiError } from "@/lib/middleware";

// GET /api/products — public, with filtering and sorting
export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const sort = searchParams.get("sort");
    const maxPrice = searchParams.get("maxPrice");
    const search = searchParams.get("search");

    // Build filter object
    const filter: Record<string, unknown> = {};
    if (category) filter.category = category;
    if (maxPrice) filter.price = { $lte: Number(maxPrice) };
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { brand: { $regex: search, $options: "i" } },
      ];
    }

    // Build sort object
    let sortOption: Record<string, 1 | -1> = { createdAt: -1 };
    switch (sort) {
      case "newest":
        sortOption = { createdAt: -1 };
        break;
      case "popular":
        sortOption = { rating: -1 };
        break;
      case "price-low":
        sortOption = { price: 1 };
        break;
      case "price-high":
        sortOption = { price: -1 };
        break;
    }

    const products = await Product.find(filter).sort(sortOption);

    return NextResponse.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return apiError(message, 500);
  }
}

// POST /api/products — admin only
export async function POST(request: Request) {
  try {
    const user = await requireAdmin(request);

    await connectDB();
    const body = await request.json();

    const product = await Product.create({
      ...body,
      createdBy: user._id,
    });

    return NextResponse.json(
      { success: true, data: product },
      { status: 201 }
    );
  } catch (error: unknown) {
    return handleAuthError(error);
  }
}
