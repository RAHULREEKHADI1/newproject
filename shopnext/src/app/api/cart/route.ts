import { NextRequest, NextResponse } from "next/server";

// NOTE: This is a simple in-memory cart for demo purposes.
// In production you would use a database or session store.

let serverCart: Array<{ productId: number; quantity: number }> = [];

// GET /api/cart — return the current cart
export async function GET() {
  return NextResponse.json({ cart: serverCart });
}

// POST /api/cart — add or update an item
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { productId, quantity } = body;

  if (!productId || typeof quantity !== "number") {
    return NextResponse.json(
      { error: "productId and quantity are required" },
      { status: 400 }
    );
  }

  const existing = serverCart.find((i) => i.productId === productId);
  if (existing) {
    existing.quantity = quantity;
  } else {
    serverCart.push({ productId, quantity });
  }

  return NextResponse.json({ cart: serverCart });
}

// DELETE /api/cart — remove an item or clear the cart
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId");

  if (productId) {
    serverCart = serverCart.filter((i) => i.productId !== Number(productId));
  } else {
    // No productId = clear entire cart
    serverCart = [];
  }

  return NextResponse.json({ cart: serverCart });
}
