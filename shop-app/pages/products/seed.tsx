import Head from "next/head";
import { useState } from "react";
import Link from "next/link";

export default function SeedPage() {
  const [status, setStatus] = useState<"idle"|"loading"|"done"|"error">("idle");
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const handleSeed = async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/products/seed", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setCount(data.count);
        setMessage(data.message);
        setStatus("done");
      } else {
        setMessage(data.message || "Seed failed");
        setStatus("error");
      }
    } catch (e) {
      setMessage("Network error. Is MongoDB running?");
      setStatus("error");
    }
  };

  return (
    <>
      <Head><title>Seed Database — My Shop</title></Head>
      <div style={{ height: 5, background: "linear-gradient(90deg, #f43f7a, #ff8fab)" }} />
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "60px 24px 80px", textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🌱</div>
        <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 36, fontWeight: 800, color: "var(--text)", marginBottom: 12 }}>
          Seed Database
        </h1>
        <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.7, marginBottom: 36 }}>
          This will fetch <strong>100 products</strong> from DummyJSON and insert them into your MongoDB database.
          Existing products will be cleared first.
        </p>

        {/* Info box */}
        <div style={{ background: "rgba(244,63,122,0.04)", borderRadius: 16, padding: "20px 24px", marginBottom: 32, border: "1px solid rgba(244,63,122,0.12)", textAlign: "left" }}>
          <p style={{ fontWeight: 600, fontSize: 14, color: "var(--text2)", marginBottom: 8 }}>ℹ️ Before seeding:</p>
          <ol style={{ fontSize: 13, color: "var(--muted)", lineHeight: 2, paddingLeft: 20 }}>
            <li>Make sure MongoDB is running locally on port <code style={{ background: "rgba(244,63,122,0.08)", padding: "1px 6px", borderRadius: 4, color: "var(--pink)" }}>27017</code></li>
            <li>Or set <code style={{ background: "rgba(244,63,122,0.08)", padding: "1px 6px", borderRadius: 4, color: "var(--pink)" }}>MONGODB_URI</code> in your <code style={{ background: "rgba(244,63,122,0.08)", padding: "1px 6px", borderRadius: 4, color: "var(--pink)" }}>.env.local</code></li>
            <li>Click the button below to seed</li>
          </ol>
        </div>

        {/* Status result */}
        {status === "done" && (
          <div style={{ marginBottom: 24, padding: "16px 20px", borderRadius: 16, background: "rgba(34,197,94,0.07)", border: "1px solid rgba(34,197,94,0.2)", color: "#16a34a", fontSize: 14, fontWeight: 500 }}>
            ✅ {message} — {count} products inserted!
          </div>
        )}
        {status === "error" && (
          <div style={{ marginBottom: 24, padding: "16px 20px", borderRadius: 16, background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.15)", color: "#ef4444", fontSize: 14 }}>
            ❌ {message}
          </div>
        )}

        <button onClick={handleSeed} disabled={status === "loading"} style={{
          padding: "15px 40px", borderRadius: 999, border: "none", cursor: status === "loading" ? "not-allowed" : "pointer",
          background: status === "loading" ? "rgba(244,63,122,0.35)" : "linear-gradient(135deg, #f43f7a, #ff8fab)",
          color: "#fff", fontWeight: 700, fontSize: 16,
          boxShadow: "0 8px 28px rgba(244,63,122,0.3)",
          display: "inline-flex", alignItems: "center", gap: 10,
        }}>
          {status === "loading" ? (
            <>
              <span style={{ width: 18, height: 18, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", display: "inline-block", animation: "spin 0.8s linear infinite" }} />
              Seeding…
            </>
          ) : status === "done" ? "🌱 Re-seed Database" : "🌱 Seed Now"}
        </button>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24 }}>
          <Link href="/products" style={{ padding: "12px 24px", borderRadius: 999, textDecoration: "none", color: "var(--muted)", border: "1.5px solid rgba(244,63,122,0.15)", fontSize: 14, fontWeight: 500 }}>
            ← Back to Products
          </Link>
        </div>
      </div>
    </>
  );
}
