import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/mongoose";
import Cart from "../../../models/Cart";

function getSessionId(req: NextApiRequest): string {
  return (req.cookies?.sessionId as string) || (req.query?.sessionId as string) || "default-session";
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectDB();
  const sessionId = getSessionId(req);
  const { productId } = req.query as { productId: string };

  // ── UPDATE QUANTITY ───────────────────────────────────────────────────────
  if (req.method === "PUT") {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) return res.status(400).json({ message: "quantity must be >= 1" });

    const cart = await Cart.findOne({ sessionId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.productId === productId);
    if (!item) return res.status(404).json({ message: "Item not in cart" });

    item.quantity = quantity;
    await cart.save();

    const total = cart.items.reduce((s, i) => s + i.price * i.quantity, 0);
    return res.status(200).json({ items: cart.items, total: Math.round(total * 100) / 100 });
  }

  // ── REMOVE ITEM ───────────────────────────────────────────────────────────
  if (req.method === "DELETE") {
    const cart = await Cart.findOne({ sessionId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.productId !== productId) as typeof cart.items;
    await cart.save();

    const total = cart.items.reduce((s, i) => s + i.price * i.quantity, 0);
    return res.status(200).json({ items: cart.items, total: Math.round(total * 100) / 100, count: cart.items.length });
  }

  res.setHeader("Allow", ["PUT", "DELETE"]);
  return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
}
