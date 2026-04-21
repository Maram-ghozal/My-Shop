import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/product";
import { useCart } from "../context/CartContext";

interface Props {
  product: Product;
  onDelete?: (id: string) => void;
}

export default function ProductCard({ product, onDelete }: Props) {
  const { addToCart, loading } = useCart();
  const id = (product as unknown as { _id: string })._id || String(product.id);

  const handleAdd = () => {
    addToCart({
      productId: id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
    });
  };

  return (
    <div className="card-hover" style={{
      background: "#fff", borderRadius: 20, overflow: "hidden",
      border: "1px solid rgba(244,63,122,0.1)",
      boxShadow: "0 4px 24px rgba(244,63,122,0.06)",
      display: "flex", flexDirection: "column",
    }}>
      {/* Image */}
      <div style={{ position: "relative", width: "100%", height: 200, background: "var(--bg2)", overflow: "hidden" }}>
        <Image src={product.thumbnail} alt={product.title} fill
          style={{ objectFit: "cover", transition: "transform 0.4s ease" }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/400x200/fff0f3/f43f7a?text=No+Image"; }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(244,63,122,0.08), transparent 60%)" }} />
        {product.discountPercentage > 5 && (
          <div style={{ position: "absolute", top: 12, right: 12, background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", borderRadius: 999, padding: "4px 10px", fontSize: 11, fontWeight: 700, boxShadow: "0 4px 10px rgba(244,63,122,0.4)" }}>
            -{Math.round(product.discountPercentage)}%
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "16px 18px 18px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
          <span className="pill" style={{ background: "rgba(244,63,122,0.08)", color: "var(--pink)" }}>{product.category}</span>
          {product.brand && <span className="pill" style={{ background: "rgba(244,63,122,0.05)", color: "var(--muted)" }}>{product.brand}</span>}
        </div>

        <h3 style={{ fontFamily: "Playfair Display, serif", fontWeight: 600, fontSize: 15, lineHeight: 1.35, marginBottom: 6, color: "var(--text)", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical" }}>
          {product.title}
        </h3>
        <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.6, marginBottom: 12, flex: 1, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
          {product.description}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 22, color: "var(--pink)" }}>${product.price}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(244,63,122,0.06)", borderRadius: 999, padding: "4px 10px" }}>
            <span style={{ color: "#f43f7a", fontSize: 12 }}>♥</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text2)" }}>{product.rating} · {product.stock} left</span>
          </div>
        </div>

        {/* Actions */}
        <button onClick={handleAdd} disabled={loading} style={{
          width: "100%", padding: "10px", borderRadius: 12, border: "none", cursor: loading ? "not-allowed" : "pointer",
          background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff",
          fontWeight: 700, fontSize: 13, marginBottom: 8,
          boxShadow: "0 4px 14px rgba(244,63,122,0.25)", transition: "opacity 0.2s",
        }}>
          🛍️ Add to Cart
        </button>
        <div style={{ display: "flex", gap: 8 }}>
          <Link href={`/products/${id}`} style={{ flex: 1, textAlign: "center", padding: "8px", borderRadius: 10, fontSize: 12, fontWeight: 600, textDecoration: "none", background: "rgba(244,63,122,0.07)", color: "var(--pink)", border: "1px solid rgba(244,63,122,0.12)" }}>
            View
          </Link>
          <Link href={`/products/${id}/edit`} style={{ flex: 1, textAlign: "center", padding: "8px", borderRadius: 10, fontSize: 12, fontWeight: 600, textDecoration: "none", background: "rgba(255,107,53,0.07)", color: "#ff6b35", border: "1px solid rgba(255,107,53,0.12)" }}>
            Edit
          </Link>
          {onDelete && (
            <button onClick={() => onDelete(id)} style={{ padding: "8px 12px", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer", background: "rgba(239,68,68,0.07)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.12)" }}>
              ✕
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
