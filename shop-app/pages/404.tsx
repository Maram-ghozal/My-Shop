import Head from "next/head";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <Head><title>404 — Page Not Found | My Shop</title></Head>
      <div style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", textAlign: "center",
        background: "linear-gradient(150deg, #fff5f7 0%, #fdf8f6 50%, #fff0f8 100%)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,63,122,0.08) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,143,171,0.08) 0%, transparent 70%)" }} />

        {/* 404 */}
        <div style={{ position: "relative", marginBottom: 32 }}>
          <div style={{ fontSize: "clamp(100px, 20vw, 180px)", fontFamily: "Playfair Display, serif", fontWeight: 800, lineHeight: 1, color: "transparent", WebkitTextStroke: "3px rgba(244,63,122,0.12)", userSelect: "none" }}>
            404
          </div>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "clamp(40px, 8vw, 72px)" }}>
            🌸
          </div>
        </div>

        <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(24px, 5vw, 36px)", fontWeight: 800, color: "var(--text)", marginBottom: 14 }}>
          Page Not Found
        </h1>
        <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 380, lineHeight: 1.7, marginBottom: 36 }}>
          Oops! The page you're looking for seems to have wandered off. Let's get you back on track 💖
        </p>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/" style={{
            padding: "13px 28px", borderRadius: 999, textDecoration: "none",
            background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", fontWeight: 700, fontSize: 14,
            boxShadow: "0 6px 20px rgba(244,63,122,0.3)",
          }}>
            ← Back to Home
          </Link>
          <Link href="/products" style={{
            padding: "13px 28px", borderRadius: 999, textDecoration: "none",
            background: "#fff", color: "var(--text2)", fontWeight: 600, fontSize: 14,
            border: "1.5px solid rgba(244,63,122,0.2)",
            boxShadow: "0 4px 14px rgba(244,63,122,0.08)",
          }}>
            Browse Products
          </Link>
        </div>

        <p style={{ marginTop: 48, fontSize: 12, color: "rgba(244,63,122,0.3)", fontFamily: "Playfair Display, serif" }}>
          Error 404 · My Shop
        </p>
      </div>
    </>
  );
}
