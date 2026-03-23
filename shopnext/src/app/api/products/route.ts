import { NextRequest, NextResponse } from "next/server";
import { products, getProductsByCategory } from "@/lib/products";

// GET /api/products
// Query params: ?category=beauty&search=lipstick&limit=10
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";
  const search = searchParams.get("search") || "";
  const limit = parseInt(searchParams.get("limit") || "100");

  let result = getProductsByCategory(category);

  // Filter by search term
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  // Apply limit
  result = result.slice(0, limit);

  return NextResponse.json({
    products: result,
    total: result.length,
    category,
  });
}
