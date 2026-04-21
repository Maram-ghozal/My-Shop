import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/mongoose";
import Product from "../../../models/Product";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectDB();

  // ── GET ALL ──────────────────────────────────────────────────────────────
  if (req.method === "GET") {
    const { limit = "30", skip = "0", category, brand, search } = req.query;

    const query: Record<string, unknown> = {};
    if (category) query.category = category;
    if (brand)    query.brand    = brand;
    if (search)   query.title    = { $regex: search, $options: "i" };

    const [products, total] = await Promise.all([
      Product.find(query)
        .skip(Number(skip))
        .limit(Number(limit))
        .sort({ createdAt: -1 })
        .lean(),
      Product.countDocuments(query),
    ]);

    return res.status(200).json({ products, total, skip: Number(skip), limit: Number(limit) });
  }

  // ── POST (CREATE) ─────────────────────────────────────────────────────────
  if (req.method === "POST") {
    const { title, description, price, stock, brand, category, thumbnail, images, discountPercentage } = req.body;

    if (!title || !description || price === undefined || stock === undefined || !category) {
      return res.status(400).json({ message: "Missing required fields: title, description, price, stock, category" });
    }

    const product = await Product.create({
      title, description, price, stock,
      brand: brand || "",
      category,
      thumbnail: thumbnail || "",
      images: images || [],
      discountPercentage: discountPercentage || 0,
    });

    return res.status(201).json(product);
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
}
