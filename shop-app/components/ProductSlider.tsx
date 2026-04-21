import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/product";
import { useCart } from "../context/CartContext";

interface Props { products: Product[]; }

export default function ProductSlider({ products }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const { addToCart } = useCart();

  const CARD_W = 280, GAP = 20;

  const scroll = (dir: "left" | "right") => {
    trackRef.current?.scrollBy({ left: dir === "right" ? CARD_W + GAP : -(CARD_W + GAP), behavior: "smooth" });
  };
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (trackRef.current?.offsetLeft || 0));
    setScrollLeft(trackRef.current?.scrollLeft || 0);
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    trackRef.current.scrollLeft = scrollLeft - (e.pageX - trackRef.current.offsetLeft - startX) * 1.5;
  };
  const onMouseUp = () => setIsDragging(false);
  const onScroll = () => {
    if (trackRef.current) setActiveIdx(Math.round(trackRef.current.scrollLeft / (CARD_W + GAP)));
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {["left","right"].map(dir => (
        <button key={dir} onClick={() => scroll(dir as "left"|"right")} style={{
          position: "absolute", top: "50%", transform: "translateY(-50%)",
          [dir === "left" ? "left" : "right"]: -18, zIndex: 10,
          width: 44, height: 44, borderRadius: "50%",
          background: "linear-gradient(135deg, #f43f7a, #ff8fab)",
          border: "none", cursor: "pointer", color: "#fff", fontSize: 18,
          boxShadow: "0 6px 20px rgba(244,63,122,0.35)", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "transform 0.2s",
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-50%) scale(1.1)")}
        onMouseLeave={e => (e.currentTarget.style.transform = "translateY(-50%) scale(1)")}>
          {dir === "left" ? "←" : "→"}
        </button>
      ))}

      <div ref={trackRef} onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp} onScroll={onScroll} className="hide-scroll"
        style={{ display: "flex", gap: GAP, overflowX: "auto", padding: "12px 8px 16px", scrollSnapType: "x mandatory", cursor: isDragging ? "grabbing" : "grab", userSelect: "none" }}>
        {products.map((product, i) => {
          const id = product._id || String(product.id);
          return (
            <div key={id} style={{
              flexShrink: 0, width: CARD_W, borderRadius: 20, overflow: "hidden",
              background: "#fff", border: "1px solid rgba(244,63,122,0.1)",
              boxShadow: i === activeIdx ? "0 16px 48px rgba(244,63,122,0.2)" : "0 4px 20px rgba(244,63,122,0.06)",
              scrollSnapAlign: "start",
              transform: i === activeIdx ? "scale(1.03)" : "scale(1)",
              transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
            }}>
              <div style={{ position: "relative", height: 190, background: "var(--bg2)" }}>
                <Image src={product.thumbnail} alt={product.title} fill style={{ objectFit: "cover" }} sizes="280px"
                  onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/280x190/fff0f3/f43f7a?text=No+Image"; }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(244,63,122,0.1) 0%, transparent 50%)" }} />
                {product.discountPercentage > 10 && (
                  <div style={{ position: "absolute", top: 10, right: 10, background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", borderRadius: 999, padding: "3px 9px", fontSize: 10, fontWeight: 700 }}>
                    -{Math.round(product.discountPercentage)}%
                  </div>
                )}
              </div>
              <div style={{ padding: "14px 16px" }}>
                <span className="pill" style={{ background: "rgba(244,63,122,0.08)", color: "var(--pink)", marginBottom: 6, display: "inline-flex", fontSize: 10 }}>
                  {product.brand || product.category}
                </span>
                <h3 style={{ fontFamily: "Playfair Display, serif", fontWeight: 600, fontSize: 14, marginBottom: 8, color: "var(--text)", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical" }}>
                  {product.title}
                </h3>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 18, color: "var(--pink)" }}>${product.price}</span>
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>♥ {product.rating}</span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button onClick={() => addToCart({ productId: id, title: product.title, price: product.price, thumbnail: product.thumbnail })}
                    style={{ flex: 1, padding: "8px", borderRadius: 10, border: "none", cursor: "pointer", background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", fontSize: 11, fontWeight: 700 }}>
                    🛍️ Add
                  </button>
                  <Link href={`/products/${id}`} style={{ flex: 1, textAlign: "center", padding: "8px", borderRadius: 10, background: "rgba(244,63,122,0.07)", color: "var(--pink)", textDecoration: "none", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    View →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 8 }}>
        {Array.from({ length: Math.ceil(products.length / 3) }).map((_, i) => (
          <div key={i} style={{ height: 6, borderRadius: 999, transition: "all 0.3s", width: i === Math.floor(activeIdx / 3) ? 24 : 6, background: i === Math.floor(activeIdx / 3) ? "var(--pink)" : "rgba(244,63,122,0.2)" }} />
        ))}
      </div>
    </div>
  );
}
