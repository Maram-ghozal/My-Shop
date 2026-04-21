import Head from "next/head";
import Link from "next/link";
import ProductSlider from "../components/ProductSlider";
import { Product, ProductsResponse } from "../types/product";
import { GetStaticProps } from "next";

interface Props { featuredProducts: Product[]; totalProducts: number; }

export default function Home({ featuredProducts, totalProducts }: Props) {
  return (
    <>
      <Head>
        <title>My Shop — Premium Products</title>
        <meta name="description" content="Discover premium products from top brands" />
      </Head>

      {/* ── HERO ── */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        background: "linear-gradient(150deg, #fff5f7 0%, #fdf8f6 50%, #fff0f8 100%)",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative blobs */}
        <div className="blob" style={{
          position: "absolute", top: -80, right: -80, width: 420, height: 420,
          background: "radial-gradient(circle, rgba(244,63,122,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div className="blob" style={{
          position: "absolute", bottom: -60, left: -40, width: 300, height: 300,
          background: "radial-gradient(circle, rgba(255,143,171,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        {/* Floating hearts */}
        {["top-24 right-1/4","bottom-32 right-16","top-1/2 left-8"].map((pos, i) => (
          <div key={i} className={`absolute ${pos} float`} style={{ position: "absolute", fontSize: [28,18,22][i], opacity: 0.18, animationDelay: `${i*1.2}s` }}>
            ♥
          </div>
        ))}

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}
          className="grid-cols-1 lg:grid-cols-2">
          
          {/* Text */}
          <div>
            <div className="fade-up" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(244,63,122,0.08)", borderRadius: 999,
              padding: "7px 18px", marginBottom: 28,
              border: "1px solid rgba(244,63,122,0.15)",
            }}>
              <span style={{ fontSize: 14 }}>🛍️</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--pink)", letterSpacing: "0.04em" }}>
                {totalProducts}+ Products Available
              </span>
            </div>

            <h1 className="fade-up" style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "clamp(42px, 6vw, 72px)",
              fontWeight: 800, lineHeight: 1.1, marginBottom: 24,
              color: "var(--text)", animationDelay: "0.1s",
            }}>
              Shop What<br />
              You <span className="gradient-text">Love</span>
            </h1>

            <p className="fade-up" style={{ fontSize: 17, lineHeight: 1.75, color: "var(--muted)", maxWidth: 440, marginBottom: 36, animationDelay: "0.2s" }}>
              Curated products from the world's top brands — discover, compare, and shop with ease.
            </p>

            <div className="fade-up" style={{ display: "flex", gap: 14, flexWrap: "wrap", animationDelay: "0.3s" }}>
              <Link href="/products" style={{
                padding: "14px 32px", borderRadius: 999,
                background: "linear-gradient(135deg, #f43f7a, #ff8fab)",
                color: "#fff", fontWeight: 700, fontSize: 15, textDecoration: "none",
                boxShadow: "0 8px 28px rgba(244,63,122,0.35)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 36px rgba(244,63,122,0.45)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(244,63,122,0.35)"; }}>
                Browse Products →
              </Link>
              <Link href="/contact" style={{
                padding: "14px 32px", borderRadius: 999,
                background: "#fff", color: "var(--text2)", fontWeight: 600, fontSize: 15, textDecoration: "none",
                border: "1.5px solid rgba(244,63,122,0.2)",
                boxShadow: "0 4px 16px rgba(244,63,122,0.08)",
                transition: "all 0.2s",
              }}>
                Contact Us
              </Link>
            </div>
          </div>

          {/* Stats cards — right side */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="hidden lg:grid">
            {[
              { emoji: "🛍️", value: totalProducts+"+", label: "Products" },
              { emoji: "🏷️", value: "30+", label: "Brands" },
              { emoji: "✨", value: "15+", label: "Categories" },
              { emoji: "💖", value: "10K+", label: "Happy Shoppers" },
            ].map((s, i) => (
              <div key={s.label} className="fade-up" style={{
                background: "#fff", borderRadius: 20, padding: "24px 20px",
                border: "1px solid rgba(244,63,122,0.1)",
                boxShadow: "0 4px 20px rgba(244,63,122,0.07)",
                animationDelay: `${0.15 * i + 0.3}s`,
              }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{s.emoji}</div>
                <div style={{ fontFamily: "Playfair Display, serif", fontSize: 30, fontWeight: 800, color: "var(--pink)", marginBottom: 4 }}>{s.value}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED SLIDER ── */}
      {featuredProducts.length > 0 && (
        <section style={{ padding: "80px 24px", background: "#fff" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 40 }}>
              <div>
                <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)", marginBottom: 8 }}>Featured</p>
                <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 36, fontWeight: 700, color: "var(--text)" }}>
                  Top Picks For You 💖
                </h2>
              </div>
              <Link href="/products" style={{ fontSize: 14, fontWeight: 600, color: "var(--pink)", textDecoration: "none" }}>
                View all →
              </Link>
            </div>
            <ProductSlider products={featuredProducts} />
          </div>
        </section>
      )}

      {/* ── CATEGORIES PROMO ── */}
      <section style={{ padding: "80px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)", marginBottom: 8 }}>Categories</p>
            <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 36, fontWeight: 700, color: "var(--text)" }}>
              Shop by Category
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
            {[
              { emoji: "📱", label: "Smartphones" },
              { emoji: "💻", label: "Laptops" },
              { emoji: "👗", label: "Fashion" },
              { emoji: "💄", label: "Beauty" },
              { emoji: "🏠", label: "Home" },
              { emoji: "🚗", label: "Automotive" },
            ].map((c, i) => (
              <Link key={c.label} href={`/products?category=${c.label.toLowerCase()}`}
                style={{ textDecoration: "none" }}>
                <div className="card-hover" style={{
                  background: "#fff", borderRadius: 20, padding: "28px 16px",
                  textAlign: "center", border: "1px solid rgba(244,63,122,0.1)",
                  boxShadow: "0 4px 16px rgba(244,63,122,0.05)",
                }}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>{c.emoji}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)" }}>{c.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <div style={{
            borderRadius: 28, padding: "60px 40px",
            background: "linear-gradient(135deg, #f43f7a 0%, #ff8fab 100%)",
            boxShadow: "0 20px 60px rgba(244,63,122,0.3)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: -30, right: -30, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
            <div style={{ position: "absolute", bottom: -20, left: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
            <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 36, fontWeight: 700, color: "#fff", marginBottom: 14, position: "relative" }}>
              Ready to Discover? ✨
            </h2>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 16, marginBottom: 32, position: "relative" }}>
              Browse our full collection and find something you'll love.
            </p>
            <Link href="/products" style={{
              display: "inline-block", padding: "14px 36px", borderRadius: 999,
              background: "#fff", color: "var(--pink)", fontWeight: 700, fontSize: 15,
              textDecoration: "none", boxShadow: "0 6px 24px rgba(0,0,0,0.12)",
              position: "relative",
            }}>
              Shop Now →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const [featRes, totalRes] = await Promise.all([
      fetch("https://dummyjson.com/products?limit=20"),
      fetch("https://dummyjson.com/products?limit=1"),
    ]);
    const featData: ProductsResponse = await featRes.json();
    const totalData = await totalRes.json();
    return { props: { featuredProducts: featData.products, totalProducts: totalData.total }, revalidate: 60 };
  } catch {
    return { props: { featuredProducts: [], totalProducts: 194 }, revalidate: 30 };
  }
};
