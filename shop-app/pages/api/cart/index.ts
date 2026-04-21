import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/mongoose";
import Cart from "../../../models/Cart";

// Simple session via cookie header (or query param for simplicity)
function getSessionId(req: NextApiRequest): string {
  return (req.cookies?.sessionId as string) || (req.query?.sessionId as string) || "default-session";
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectDB();
  const sessionId = getSessionId(req);

  // ── GET CART ──────────────────────────────────────────────────────────────
  if (req.method === "GET") {
    const cart = await Cart.findOne({ sessionId }).lean();
    const items = cart?.items || [];
    const total = items.reduce((sum: number, i: { price: number; quantity: number }) => sum + i.price * i.quantity, 0);
    return res.status(200).json({ items, total: Math.round(total * 100) / 100, count: items.length });
  }

  // ── ADD TO CART ───────────────────────────────────────────────────────────
  if (req.method === "POST") {
    const { productId, title, price, thumbnail, quantity = 1 } = req.body;
    if (!productId || !title || price === undefined) {
      return res.status(400).json({ message: "productId, title and price are required" });
    }

    let cart = await Cart.findOne({ sessionId });
    if (!cart) cart = await Cart.create({ sessionId, items: [] });

    const existing = cart.items.find((i) => i.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({ productId, title, price, thumbnail: thumbnail || "", quantity });
    }

    await cart.save();
    const total = cart.items.reduce((s, i) => s + i.price * i.quantity, 0);
    return res.status(200).json({ items: cart.items, total: Math.round(total * 100) / 100, count: cart.items.length });
  }

  // ── CLEAR CART ────────────────────────────────────────────────────────────
  if (req.method === "DELETE") {
    await Cart.findOneAndUpdate({ sessionId }, { items: [] });
    return res.status(200).json({ items: [], total: 0, count: 0 });
  }

  res.setHeader("Allow", ["GET", "POST", "DELETE"]);
  return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
}
