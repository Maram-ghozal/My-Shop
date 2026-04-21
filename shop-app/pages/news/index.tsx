import Head from "next/head";
import { GetServerSideProps } from "next";
import { useEffect } from "react";
import toast from "react-hot-toast";
import Link from "next/link";

interface NewsItem {
  id: number;
  title: string;
  category: string;
  time: string;
  emoji: string;
}

interface ToastMsg {
  message: string;
  type: string;
}

interface Props {
  news: NewsItem[];
  toast: ToastMsg;
  fetchedAt: string;
}

export default function NewsPage({ news, toast: toastMsg, fetchedAt }: Props) {
  // Fire the random toast on every SSR render
  useEffect(() => {
    const colors: Record<string, string> = {
      sale:  "#f43f7a",
      info:  "#3b82f6",
      new:   "#16a34a",
      warn:  "#f59e0b",
      promo: "#8b5cf6",
    };
    const color = colors[toastMsg.type] || "#f43f7a";

    toast(toastMsg.message, {
      duration: 5000,
      style: {
        background: "#fff",
        color: "#1a0a12",
        border: `1px solid ${color}33`,
        borderLeft: `4px solid ${color}`,
        borderRadius: 14,
        fontSize: 13,
        fontFamily: "Outfit, sans-serif",
        boxShadow: `0 8px 32px ${color}22`,
        maxWidth: 380,
      },
    });
  }, [toastMsg.message, toastMsg.type]);

  const categories = [...new Set(news.map(n => n.category))];

  return (
    <>
      <Head><title>News & Updates — My Shop</title></Head>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(150deg, #fff5f7 0%, #fdf8f6 100%)",
        padding: "80px 24px 56px",
        borderBottom: "1px solid rgba(244,63,122,0.1)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -60, right: "20%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,63,122,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)", marginBottom: 8 }}>Latest</p>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 44, fontWeight: 800, color: "var(--text)", marginBottom: 8 }}>
                News & Updates 📰
              </h1>
              <p style={{ fontSize: 15, color: "var(--muted)" }}>
                Stay up to date with the latest product news and deals.{" "}
                <span style={{ fontSize: 12, color: "rgba(244,63,122,0.5)" }}>
                  Server-rendered at {new Date(fetchedAt).toLocaleTimeString()}
                </span>
              </p>
            </div>
            {/* SSR badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 999, background: "rgba(244,63,122,0.08)", border: "1px solid rgba(244,63,122,0.15)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--pink)", display: "inline-block", animation: "pulse 1.5s infinite" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--pink)" }}>Live SSR</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 80px" }}>
        {/* SSR explanation card */}
        <div style={{ background: "rgba(244,63,122,0.04)", borderRadius: 16, padding: "16px 20px", marginBottom: 32, border: "1px solid rgba(244,63,122,0.12)", display: "flex", alignItems: "flex-start", gap: 12 }}>
          <span style={{ fontSize: 20, flexShrink: 0 }}>⚡</span>
          <div>
            <p style={{ fontWeight: 600, fontSize: 14, color: "var(--text2)", marginBottom: 2 }}>Server-Side Rendering (SSR)</p>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>
              This page uses <code style={{ background: "rgba(244,63,122,0.08)", padding: "1px 6px", borderRadius: 4, color: "var(--pink)", fontSize: 12 }}>getServerSideProps</code> — fetched fresh on every request.
              The notification toast you see is randomly picked on the server each time you load this page.
            </p>
          </div>
        </div>

        {/* Category tabs */}
        <div style={{ display: "flex", gap: 10, marginBottom: 32, flexWrap: "wrap" }}>
          <span className="pill" style={{ background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", padding: "7px 16px", fontSize: 12 }}>
            All ({news.length})
          </span>
          {categories.map(cat => (
            <span key={cat} className="pill" style={{ background: "rgba(244,63,122,0.07)", color: "var(--muted)", padding: "7px 16px", fontSize: 12 }}>
              {cat}
            </span>
          ))}
        </div>

        {/* News grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {news.map((item, i) => (
            <div key={item.id} className="card-hover" style={{
              background: "#fff", borderRadius: 18, padding: "22px",
              border: "1px solid rgba(244,63,122,0.08)",
              boxShadow: "0 4px 20px rgba(244,63,122,0.05)",
              animationDelay: `${i * 0.05}s`,
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                {/* Emoji icon */}
                <div style={{
                  width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                  background: "rgba(244,63,122,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22,
                }}>
                  {item.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span className="pill" style={{ background: "rgba(244,63,122,0.07)", color: "var(--pink)", fontSize: 10, padding: "3px 10px" }}>
                      {item.category}
                    </span>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{item.time}</span>
                  </div>
                  <p style={{ fontFamily: "Playfair Display, serif", fontWeight: 600, fontSize: 15, color: "var(--text)", lineHeight: 1.4 }}>
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Link to products */}
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <p style={{ color: "var(--muted)", marginBottom: 16 }}>Interested in a deal? Check out our products!</p>
          <Link href="/products" style={{
            padding: "13px 28px", borderRadius: 999, textDecoration: "none",
            background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff",
            fontWeight: 700, fontSize: 14, boxShadow: "0 6px 20px rgba(244,63,122,0.3)",
          }}>
            Browse Products →
          </Link>
        </div>
      </div>
    </>
  );
}

// ── SSR — fresh every request ─────────────────────────────────────────────────
export const getServerSideProps: GetServerSideProps = async ({ req }) => {
  const protocol = req.headers["x-forwarded-proto"] || "http";
  const host = req.headers.host;
  try {
    const res = await fetch(`${protocol}://${host}/api/news`);
    const data = await res.json();
    return { props: data };
  } catch {
    return {
      props: {
        news: [],
        toast: { message: "Welcome to My Shop! 💖", type: "info" },
        fetchedAt: new Date().toISOString(),
      },
    };
  }
};
