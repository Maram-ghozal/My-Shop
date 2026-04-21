import type { NextApiRequest, NextApiResponse } from "next";

// Static mock news — in production swap with a real news API
const ALL_NEWS = [
  { id: 1, title: "iPhone 16 Pro Max drops to lowest price ever", category: "Tech", time: "2 hours ago", emoji: "📱" },
  { id: 2, title: "Summer Sale: Up to 70% off skincare brands", category: "Beauty", time: "4 hours ago", emoji: "💄" },
  { id: 3, title: "New laptop lineup from Dell hits the market", category: "Laptops", time: "5 hours ago", emoji: "💻" },
  { id: 4, title: "Watches trending — luxury brands see surge", category: "Fashion", time: "6 hours ago", emoji: "⌚" },
  { id: 5, title: "Top 10 home decor trends of 2025", category: "Home", time: "8 hours ago", emoji: "🏠" },
  { id: 6, title: "Electric vehicles accessories market booming", category: "Automotive", time: "10 hours ago", emoji: "🚗" },
  { id: 7, title: "Fragrances from Paris: New collections arrive", category: "Fragrances", time: "12 hours ago", emoji: "🌸" },
  { id: 8, title: "Grocery prices fall for third straight month", category: "Groceries", time: "14 hours ago", emoji: "🛒" },
  { id: 9, title: "Smart furniture becoming mainstream in Egypt", category: "Furniture", time: "1 day ago", emoji: "🪑" },
  { id: 10, title: "Sunglasses: Best picks under $50 this season", category: "Fashion", time: "1 day ago", emoji: "🕶️" },
  { id: 11, title: "Motorcycle sales up 35% in Q1 2025", category: "Automotive", time: "2 days ago", emoji: "🏍️" },
  { id: 12, title: "LED lighting saves households $200/year average", category: "Lighting", time: "2 days ago", emoji: "💡" },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).end();

  // Random toast message — picked fresh on every SSR request
  const toasts = [
    { message: "🔥 Flash Sale! 30% off smartphones today only", type: "sale" },
    { message: "📦 Free shipping on orders over $50", type: "info" },
    { message: "⭐ New products just added to the catalog!", type: "new" },
    { message: "💖 Limited stock on top-rated items", type: "warn" },
    { message: "🎉 Welcome! Use code SHOP10 for 10% off", type: "promo" },
    { message: "🚀 Same-day delivery available in Cairo", type: "info" },
  ];
  const randomToast = toasts[Math.floor(Math.random() * toasts.length)];

  // Cache for 5 minutes on CDN but always fresh on server
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate");
  return res.status(200).json({ news: ALL_NEWS, toast: randomToast, fetchedAt: new Date().toISOString() });
}
