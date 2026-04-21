import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { GetStaticPaths, GetStaticProps } from "next";
import { useState } from "react";
import toast from "react-hot-toast";
import { useCart } from "../../context/CartContext";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

interface Props { product: Product; revalidatedAt: string; }

export default function ProductDetail({ product, revalidatedAt }: Props) {
  const router = useRouter();
  const [activeImg, setActiveImg] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const { addToCart } = useCart();

  if (router.isFallback) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(244,63,122,0.2)", borderTopColor: "var(--pink)", animation: "spin 0.8s linear infinite" }} />
        <p style={{ color: "var(--muted)" }}>Loading product…</p>
      </div>
    );
  }

  if (!product) return null;

  const handleDelete = async () => {
    if (!confirm("Delete this product?")) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${product._id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Product deleted successfully");
        router.push("/products");
      } else {
        toast.error("Delete failed");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setDeleting(false);
    }
  };

  const handleAddToCart = () => {
    addToCart({ productId: product._id, title: product.title, price: product.price, thumbnail: product.thumbnail });
  };

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <>
      <Head><title>{product.title} — My Shop</title></Head>
      <div style={{ height: 5, background: "linear-gradient(90deg, #f43f7a, #ff8fab)" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 80px" }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>
          <Link href="/" style={{ color: "var(--muted)", textDecoration: "none" }}>Home</Link>
          <span>›</span>
          <Link href="/products" style={{ color: "var(--muted)", textDecoration: "none" }}>Products</Link>
          <span>›</span>
          <span style={{ color: "var(--pink)", fontWeight: 500 }}>{product.title}</span>
        </div>

        {/* ISR info */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 14px", borderRadius: 999, background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.15)", marginBottom: 28 }}>
          <span style={{ fontSize: 12 }}>🔄</span>
          <span style={{ fontSize: 11, color: "#3b82f6", fontWeight: 600 }}>ISR · cached at {new Date(revalidatedAt).toLocaleTimeString()}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }} className="grid-cols-1 lg:grid-cols-2">
          {/* Images */}
          <div>
            <div style={{ position: "relative", borderRadius: 24, overflow: "hidden", marginBottom: 14, background: "var(--bg2)", border: "1px solid rgba(244,63,122,0.08)" }}>
              <div style={{ height: 440, position: "relative" }}>
                <Image src={images[activeImg]} alt={product.title} fill
                  style={{ objectFit: "cover" }} sizes="(max-width:1024px) 100vw, 50vw" priority
                  onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/600x440/fff0f3/f43f7a?text=No+Image"; }} />
              </div>
              <div style={{ position: "absolute", top: 16, left: 16, background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", borderRadius: 999, padding: "5px 14px", fontSize: 11, fontWeight: 700 }}>
                #{product._id.slice(-6)}
              </div>
            </div>
            {/* Thumbnails */}
            <div style={{ display: "flex", gap: 10, overflowX: "auto" }} className="hide-scroll">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} style={{
                  flexShrink: 0, position: "relative", width: 72, height: 72, borderRadius: 14, overflow: "hidden",
                  cursor: "pointer", background: "var(--bg2)",
                  border: i === activeImg ? "2.5px solid var(--pink)" : "2.5px solid transparent",
                  boxShadow: i === activeImg ? "0 4px 12px rgba(244,63,122,0.25)" : "none",
                  transition: "all 0.2s",
                }}>
                  <Image src={img} alt={`view ${i+1}`} fill style={{ objectFit: "cover" }} sizes="72px"
                    onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/72x72/fff0f3/f43f7a?text=?"; }} />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
              <span className="pill" style={{ background: "rgba(244,63,122,0.08)", color: "var(--pink)" }}>{product.category}</span>
              {product.brand && <span className="pill" style={{ background: "rgba(244,63,122,0.05)", color: "var(--muted)" }}>{product.brand}</span>}
            </div>

            <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 38, fontWeight: 800, lineHeight: 1.15, marginBottom: 14, color: "var(--text)" }}>
              {product.title}
            </h1>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--muted)", marginBottom: 24 }}>{product.description}</p>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
              <span style={{ fontFamily: "Playfair Display, serif", fontSize: 48, fontWeight: 800, color: "var(--pink)" }}>${product.price}</span>
              {product.discountPercentage > 0 && (
                <span style={{ background: "rgba(244,63,122,0.1)", color: "var(--pink)", borderRadius: 999, padding: "5px 14px", fontSize: 13, fontWeight: 700 }}>
                  -{Math.round(product.discountPercentage)}% OFF
                </span>
              )}
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 28 }}>
              {[
                { label: "Rating", value: `♥ ${product.rating}` },
                { label: "In Stock", value: product.stock },
                { label: "Category", value: product.category },
              ].map(s => (
                <div key={s.label} style={{ background: "rgba(244,63,122,0.04)", borderRadius: 14, padding: "14px 10px", textAlign: "center", border: "1px solid rgba(244,63,122,0.08)" }}>
                  <p style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 16, color: "var(--text)", marginBottom: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.value}</p>
                  <p style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button onClick={handleAddToCart} style={{
                width: "100%", padding: "16px", borderRadius: 14, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff",
                fontWeight: 700, fontSize: 16, boxShadow: "0 8px 24px rgba(244,63,122,0.3)",
              }}>
                🛍️ Add to Cart
              </button>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <Link href={`/products/${product._id}/edit`} style={{
                  textAlign: "center", padding: "13px", borderRadius: 14,
                  background: "rgba(244,63,122,0.07)", color: "var(--pink)",
                  fontWeight: 600, fontSize: 14, textDecoration: "none",
                  border: "1px solid rgba(244,63,122,0.12)",
                }}>✏️ Edit</Link>
                <button onClick={handleDelete} disabled={deleting} style={{
                  padding: "13px", borderRadius: 14, cursor: deleting ? "not-allowed" : "pointer",
                  background: "rgba(239,68,68,0.07)", color: "#ef4444",
                  border: "1.5px solid rgba(239,68,68,0.15)", fontWeight: 600, fontSize: 14,
                }}>
                  {deleting ? "…" : "🗑️ Delete"}
                </button>
              </div>
              <Link href="/products" style={{ textAlign: "center", padding: "12px", borderRadius: 14, color: "var(--muted)", textDecoration: "none", fontSize: 14, border: "1.5px solid rgba(244,63,122,0.1)" }}>
                ← Back to Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── ISR ───────────────────────────────────────────────────────────────────────
export const getStaticPaths: GetStaticPaths = async () => ({ paths: [], fallback: true });

export const getStaticProps: GetStaticProps = async ({ params }) => {
  try {
    const { connectDB } = await import("../../lib/mongoose");
    const { default: Product } = await import("../../models/Product");
    await connectDB();

    const product = await Product.findById(params?.id).lean();
    if (!product) return { notFound: true };

    return {
      props: {
        product: JSON.parse(JSON.stringify(product)),
        revalidatedAt: new Date().toISOString(),
      },
      revalidate: 30,    // ← ISR
    };
  } catch {
    return { notFound: true };
  }
};
