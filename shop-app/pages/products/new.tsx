import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

const CATEGORIES = ["smartphones","laptops","fragrances","skincare","groceries","home-decoration","furniture","tops","womens-dresses","womens-shoes","mens-shirts","mens-shoes","mens-watches","womens-watches","womens-bags","womens-jewellery","sunglasses","automotive","motorcycle","lighting"];

export default function NewProduct() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", description: "", price: "", stock: "", brand: "", category: "", thumbnail: "", discountPercentage: "0" });
  const [saving, setSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title, description: form.description, category: form.category,
          price: Number(form.price), stock: Number(form.stock),
          brand: form.brand, thumbnail: form.thumbnail,
          discountPercentage: Number(form.discountPercentage),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(`Product "${data.title}" created! ✨`);
        router.push(`/products/${data._id}`);
      } else {
        toast.error(data.message || "Create failed");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  const inp: React.CSSProperties = {
    width: "100%", padding: "13px 16px", borderRadius: 12,
    border: "1.5px solid rgba(244,63,122,0.15)", background: "var(--bg2)",
    color: "var(--text)", fontSize: 14, fontFamily: "Outfit, sans-serif",
  };
  const lbl: React.CSSProperties = { fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 7, display: "block" };

  return (
    <>
      <Head><title>Add Product — My Shop</title></Head>
      <div style={{ height: 5, background: "linear-gradient(90deg, #f43f7a, #ff8fab)" }} />

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--muted)", marginBottom: 32 }}>
          <Link href="/products" style={{ color: "var(--muted)", textDecoration: "none" }}>Products</Link>
          <span>›</span>
          <span style={{ color: "var(--pink)" }}>New Product</span>
        </div>

        <div style={{ background: "#fff", borderRadius: 24, padding: "40px", border: "1px solid rgba(244,63,122,0.1)", boxShadow: "0 8px 40px rgba(244,63,122,0.08)" }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)", marginBottom: 4 }}>Create · POST /api/products</p>
          <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 32, fontWeight: 800, color: "var(--text)", marginBottom: 28 }}>
            Add Product ✨
          </h1>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              <div><label style={lbl}>Title *</label><input name="title" value={form.title} onChange={handleChange} style={inp} required placeholder="Product name" /></div>
              <div><label style={lbl}>Brand</label><input name="brand" value={form.brand} onChange={handleChange} style={inp} placeholder="Brand name" /></div>
            </div>
            <div><label style={lbl}>Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={4} style={{ ...inp, resize: "vertical" }} required placeholder="Describe the product…" />
            </div>
            <div>
              <label style={lbl}>Category *</label>
              <select name="category" value={form.category} onChange={handleChange} required style={{ ...inp, appearance: "none" }}>
                <option value="">Select a category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
              <div><label style={lbl}>Price ($) *</label><input type="number" name="price" value={form.price} onChange={handleChange} min={0} step={0.01} style={inp} required placeholder="0.00" /></div>
              <div><label style={lbl}>Stock *</label><input type="number" name="stock" value={form.stock} onChange={handleChange} min={0} style={inp} required placeholder="0" /></div>
              <div><label style={lbl}>Discount %</label><input type="number" name="discountPercentage" value={form.discountPercentage} onChange={handleChange} min={0} max={100} style={inp} /></div>
            </div>
            <div><label style={lbl}>Thumbnail URL</label><input name="thumbnail" value={form.thumbnail} onChange={handleChange} style={inp} placeholder="https://..." /></div>
            <div style={{ display: "flex", gap: 12 }}>
              <button type="submit" disabled={saving} style={{
                flex: 1, padding: "15px", borderRadius: 14, cursor: saving ? "not-allowed" : "pointer",
                background: saving ? "rgba(244,63,122,0.35)" : "linear-gradient(135deg, #f43f7a, #ff8fab)",
                color: "#fff", fontWeight: 700, fontSize: 15, border: "none",
                boxShadow: "0 6px 20px rgba(244,63,122,0.25)",
              }}>
                {saving ? "Creating…" : "✨ Create Product"}
              </button>
              <Link href="/products" style={{ padding: "15px 22px", borderRadius: 14, textDecoration: "none", color: "var(--muted)", border: "1.5px solid rgba(244,63,122,0.15)", fontSize: 14, display: "flex", alignItems: "center" }}>
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
