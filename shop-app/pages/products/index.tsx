import Head from "next/head";
import { useState, useMemo } from "react";
import { GetStaticProps } from "next";
import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import ProductSlider from "../../components/ProductSlider";
import { Product } from "../../types/product";

interface Props { products: Product[]; categories: string[]; brands: string[]; revalidatedAt: string; }

export default function ProductsPage({ products: initial, categories, brands, revalidatedAt }: Props) {
  const [products, setProducts] = useState<Product[]>(initial);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("all");
  const [brand, setBrand] = useState("all");
  const [sort, setSort] = useState<"default"|"price-asc"|"price-desc"|"rating">("default");
  const [view, setView] = useState<"grid"|"slider">("grid");

  const filtered = useMemo(() => {
    let r = [...products];
    if (search) r = r.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    if (cat !== "all") r = r.filter(p => p.category === cat);
    if (brand !== "all") r = r.filter(p => p.brand === brand);
    if (sort === "price-asc") r.sort((a,b) => a.price - b.price);
    if (sort === "price-desc") r.sort((a,b) => b.price - a.price);
    if (sort === "rating") r.sort((a,b) => b.rating - a.rating);
    return r;
  }, [products, search, cat, brand, sort]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) setProducts(prev => prev.filter((p: unknown) => {
        const prod = p as { _id?: string; id?: number };
        return (prod._id || prod.id) !== (id as unknown);
      }));
    } catch { alert("Delete failed."); }
  };

  const chip = (active: boolean): React.CSSProperties => ({
    padding: "6px 16px", borderRadius: 999, fontSize: 12, fontWeight: 600, cursor: "pointer",
    border: "none", transition: "all 0.2s",
    background: active ? "linear-gradient(135deg, #f43f7a, #ff8fab)" : "rgba(244,63,122,0.07)",
    color: active ? "#fff" : "var(--muted)",
    boxShadow: active ? "0 4px 12px rgba(244,63,122,0.25)" : "none",
  });

  return (
    <>
      <Head><title>Products — My Shop</title></Head>

      <div style={{ background: "linear-gradient(135deg, #fff5f7 0%, #fdf8f6 100%)", padding: "60px 24px 48px", borderBottom: "1px solid rgba(244,63,122,0.1)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)" }}>Catalog · ISR</p>
            <span style={{ fontSize: 11, color: "var(--muted)" }}>· Last revalidated: {new Date(revalidatedAt).toLocaleTimeString()}</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 40, fontWeight: 800, color: "var(--text)" }}>
              All Products{" "}
              <span style={{ fontSize: 18, fontWeight: 400, color: "var(--muted)", fontFamily: "Outfit, sans-serif" }}>({filtered.length})</span>
            </h1>
            <div style={{ display: "flex", gap: 10 }}>
              <Link href="/products/seed" style={{ padding: "11px 20px", borderRadius: 999, background: "rgba(244,63,122,0.08)", color: "var(--pink)", fontWeight: 600, fontSize: 13, textDecoration: "none", border: "1px solid rgba(244,63,122,0.15)" }}>
                🌱 Seed DB
              </Link>
              <Link href="/products/new" style={{ padding: "12px 24px", borderRadius: 999, background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", fontWeight: 700, fontSize: 14, textDecoration: "none", boxShadow: "0 6px 20px rgba(244,63,122,0.3)" }}>
                + Add Product
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        {/* ISR badge */}
        <div style={{ background: "rgba(59,130,246,0.05)", borderRadius: 14, padding: "12px 18px", marginBottom: 24, border: "1px solid rgba(59,130,246,0.12)", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 16 }}>🔄</span>
          <p style={{ fontSize: 13, color: "#3b82f6" }}>
            <strong>ISR enabled</strong> — This page regenerates in the background every 30 seconds while serving cached HTML instantly.
          </p>
        </div>

        {/* Filters */}
        <div style={{ background: "#fff", borderRadius: 20, padding: "24px", marginBottom: 28, border: "1px solid rgba(244,63,122,0.1)", boxShadow: "0 4px 20px rgba(244,63,122,0.06)" }}>
          <div style={{ position: "relative", marginBottom: 18 }}>
            <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
              style={{ width: "100%", padding: "12px 16px 12px 44px", borderRadius: 12, border: "1.5px solid rgba(244,63,122,0.15)", background: "var(--bg2)", fontSize: 14, color: "var(--text)", fontFamily: "Outfit, sans-serif" }} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>Category</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button style={chip(cat==="all")} onClick={() => setCat("all")}>All</button>
              {categories.map(c => <button key={c} style={chip(cat===c)} onClick={() => setCat(c)}>{c}</button>)}
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>Brand</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button style={chip(brand==="all")} onClick={() => setBrand("all")}>All Brands</button>
              {brands.map(b => <button key={b} style={chip(brand===b)} onClick={() => setBrand(b)}>{b}</button>)}
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, paddingTop: 14, borderTop: "1px solid rgba(244,63,122,0.08)" }}>
            <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)" }}>Sort:</span>
            {(["default","price-asc","price-desc","rating"] as const).map(s => (
              <button key={s} style={chip(sort===s)} onClick={() => setSort(s)}>
                {s==="default"?"Default":s==="price-asc"?"↑ Price":s==="price-desc"?"↓ Price":"♥ Rating"}
              </button>
            ))}
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <button style={chip(view==="grid")} onClick={() => setView("grid")}>⊞ Grid</button>
              <button style={chip(view==="slider")} onClick={() => setView("slider")}>◧ Slider</button>
            </div>
          </div>
        </div>

        {view === "slider"
          ? <ProductSlider products={filtered} />
          : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
              {filtered.map((p: Product) => {
                const id = (p as unknown as { _id: string })._id || String(p.id);
                return <ProductCard key={id} product={p} onDelete={handleDelete} />;
              })}
            </div>
        }

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🌸</div>
            <p style={{ color: "var(--muted)", fontSize: 16, marginBottom: 16 }}>No products found.</p>
            <Link href="/products/seed" style={{ padding: "12px 24px", borderRadius: 999, textDecoration: "none", background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", fontWeight: 700, fontSize: 13 }}>
              🌱 Seed the database first
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

// ── ISR ───────────────────────────────────────────────────────────────────────
export const getStaticProps: GetStaticProps = async () => {
  try {
    // Dynamic import to avoid running mongoose on the client
    const { connectDB } = await import("../../lib/mongoose");
    const { default: Product } = await import("../../models/Product");
    await connectDB();

    const products = await Product.find({}).limit(100).sort({ createdAt: -1 }).lean();
    const categories = [...new Set(products.map((p) => p.category))].sort();
    const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))].sort();

    return {
      props: {
        products: JSON.parse(JSON.stringify(products)),
        categories,
        brands,
        revalidatedAt: new Date().toISOString(),
      },
      revalidate: 30,    // ← ISR: regenerate every 30s
    };
  } catch {
    return {
      props: { products: [], categories: [], brands: [], revalidatedAt: new Date().toISOString() },
      revalidate: 10,
    };
  }
};
