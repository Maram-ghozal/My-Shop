import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const { items, total, count, loading, removeFromCart, updateQuantity, clearCart } = useCart();

  return (
    <>
      <Head><title>Cart — My Shop</title></Head>
      <div style={{ height: 5, background: "linear-gradient(90deg, #f43f7a, #ff8fab)" }} />

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 12 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)", marginBottom: 4 }}>Shopping</p>
            <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 36, fontWeight: 800, color: "var(--text)" }}>
              Your Cart 🛍️{" "}
              <span style={{ fontSize: 18, fontWeight: 400, fontFamily: "Outfit, sans-serif", color: "var(--muted)" }}>({count} items)</span>
            </h1>
          </div>
          {items.length > 0 && (
            <button onClick={clearCart} style={{ padding: "10px 20px", borderRadius: 12, border: "1.5px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.07)", color: "#ef4444", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
              🗑️ Clear All
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 72, marginBottom: 20 }}>🛍️</div>
            <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 700, marginBottom: 12, color: "var(--text)" }}>Your cart is empty</h2>
            <p style={{ color: "var(--muted)", marginBottom: 28 }}>Looks like you haven't added anything yet!</p>
            <Link href="/products" style={{ padding: "13px 28px", borderRadius: 999, textDecoration: "none", background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", fontWeight: 700, fontSize: 14, boxShadow: "0 6px 20px rgba(244,63,122,0.3)" }}>
              Browse Products →
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 28, alignItems: "start" }} className="grid-cols-1 lg:grid-cols-[1fr_340px]">
            {/* Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {items.map((item) => (
                <div key={item.productId} style={{
                  display: "flex", alignItems: "center", gap: 16, padding: "16px", borderRadius: 18,
                  background: "#fff", border: "1px solid rgba(244,63,122,0.1)",
                  boxShadow: "0 4px 16px rgba(244,63,122,0.05)",
                }}>
                  {/* Thumbnail */}
                  <div style={{ position: "relative", width: 80, height: 80, borderRadius: 12, overflow: "hidden", flexShrink: 0, background: "var(--bg2)" }}>
                    <Image src={item.thumbnail} alt={item.title} fill style={{ objectFit: "cover" }} sizes="80px"
                      onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/80x80/fff0f3/f43f7a?text=?"; }} />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: "Playfair Display, serif", fontWeight: 600, fontSize: 15, color: "var(--text)", marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.title}
                    </p>
                    <p style={{ fontSize: 18, fontWeight: 700, color: "var(--pink)", fontFamily: "Playfair Display, serif" }}>
                      ${(item.price * item.quantity).toFixed(2)}
                      <span style={{ fontSize: 12, fontWeight: 400, color: "var(--muted)", marginLeft: 6 }}>
                        (${item.price} × {item.quantity})
                      </span>
                    </p>
                  </div>

                  {/* Qty controls */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} style={{
                      width: 30, height: 30, borderRadius: 8, border: "1.5px solid rgba(244,63,122,0.2)",
                      background: "rgba(244,63,122,0.06)", color: "var(--pink)", cursor: "pointer", fontSize: 16, fontWeight: 700,
                    }}>−</button>
                    <span style={{ width: 28, textAlign: "center", fontWeight: 700, fontSize: 15 }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} style={{
                      width: 30, height: 30, borderRadius: 8, border: "1.5px solid rgba(244,63,122,0.2)",
                      background: "rgba(244,63,122,0.06)", color: "var(--pink)", cursor: "pointer", fontSize: 16, fontWeight: 700,
                    }}>+</button>
                    <button onClick={() => removeFromCart(item.productId)} style={{
                      width: 30, height: 30, borderRadius: 8, border: "1.5px solid rgba(239,68,68,0.2)",
                      background: "rgba(239,68,68,0.06)", color: "#ef4444", cursor: "pointer", fontSize: 14, marginLeft: 4,
                    }}>✕</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{ background: "#fff", borderRadius: 20, padding: "28px", border: "1px solid rgba(244,63,122,0.1)", boxShadow: "0 8px 32px rgba(244,63,122,0.08)", position: "sticky", top: 88 }}>
              <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 22, fontWeight: 700, marginBottom: 20, color: "var(--text)" }}>Order Summary</h2>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
                {items.map(item => (
                  <div key={item.productId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
                    <span style={{ color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 160 }}>
                      {item.title} ×{item.quantity}
                    </span>
                    <span style={{ fontWeight: 600, color: "var(--text2)", flexShrink: 0 }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid rgba(244,63,122,0.1)", paddingTop: 16, marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, color: "var(--muted)" }}>Subtotal ({count} items)</span>
                  <span style={{ fontWeight: 600 }}>${total.toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, color: "var(--muted)" }}>Shipping</span>
                  <span style={{ fontSize: 13, color: "#16a34a", fontWeight: 600 }}>
                    {total > 50 ? "FREE 🎉" : "$5.99"}
                  </span>
                </div>
                {total <= 50 && (
                  <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
                    Add ${(50 - total).toFixed(2)} more for free shipping!
                  </p>
                )}
              </div>

              {/* Total */}
              <div style={{ background: "rgba(244,63,122,0.05)", borderRadius: 14, padding: "16px", marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid rgba(244,63,122,0.1)" }}>
                <span style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 18, color: "var(--text)" }}>Total</span>
                <span style={{ fontFamily: "Playfair Display, serif", fontWeight: 800, fontSize: 26, color: "var(--pink)" }}>
                  ${(total + (total > 50 ? 0 : 5.99)).toFixed(2)}
                </span>
              </div>

              <button style={{
                width: "100%", padding: "15px", borderRadius: 14, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff",
                fontWeight: 700, fontSize: 16, boxShadow: "0 8px 24px rgba(244,63,122,0.3)",
              }}
              onClick={() => alert("Checkout coming soon! 💖")}>
                Checkout →
              </button>
              <Link href="/products" style={{ display: "block", textAlign: "center", marginTop: 12, fontSize: 13, color: "var(--muted)", textDecoration: "none" }}>
                ← Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
