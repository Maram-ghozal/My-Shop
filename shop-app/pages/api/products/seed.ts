import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/mongoose";
import Product from "../../../models/Product";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  await connectDB();

  // Pull 100 products from DummyJSON and seed MongoDB
  const r = await fetch("https://dummyjson.com/products?limit=100");
  const { products } = await r.json();

  // Clear existing
  await Product.deleteMany({});

  const docs = products.map((p: Record<string,unknown>) => ({
    title:              p.title,
    description:        p.description,
    price:              p.price,
    discountPercentage: p.discountPercentage || 0,
    rating:             p.rating || 0,
    stock:              p.stock,
    brand:              p.brand || "",
    category:           p.category,
    thumbnail:          p.thumbnail || "",
    images:             p.images || [],
  }));

  const inserted = await Product.insertMany(docs);

  return res.status(200).json({ message: `Seeded ${inserted.length} products`, count: inserted.length });
}
