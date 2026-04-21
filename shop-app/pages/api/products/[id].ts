import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/mongoose";
import Product from "../../../models/Product";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectDB();
  const { id } = req.query as { id: string };

  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  // ── GET BY ID ─────────────────────────────────────────────────────────────
  if (req.method === "GET") {
    const product = await Product.findById(id).lean();
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.status(200).json(product);
  }

  // ── PUT (UPDATE) ──────────────────────────────────────────────────────────
  if (req.method === "PUT" || req.method === "PATCH") {
    const allowed = ["title","description","price","stock","brand","category","thumbnail","images","discountPercentage"];
    const updates: Record<string, unknown> = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });

    const product = await Product.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.status(200).json(product);
  }

  // ── DELETE ────────────────────────────────────────────────────────────────
  if (req.method === "DELETE") {
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.status(200).json({ message: "Product deleted", id });
  }

  res.setHeader("Allow", ["GET", "PUT", "PATCH", "DELETE"]);
  return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
}
