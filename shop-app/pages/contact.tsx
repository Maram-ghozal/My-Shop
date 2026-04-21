import Head from "next/head";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSending(true);
    await new Promise(r => setTimeout(r, 1200));
    setSent(true); setSending(false);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "13px 16px", borderRadius: 12,
    border: "1.5px solid rgba(244,63,122,0.15)", background: "var(--bg2)",
    color: "var(--text)", fontSize: 14, fontFamily: "Outfit, sans-serif",
  };
  const labelStyle: React.CSSProperties = { fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 7, display: "block" };

  return (
    <>
      <Head><title>Contact Us — My Shop</title></Head>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(150deg, #fff5f7 0%, #fdf8f6 100%)",
        padding: "80px 24px 60px", textAlign: "center",
        borderBottom: "1px solid rgba(244,63,122,0.1)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,63,122,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)", marginBottom: 10 }}>Get in Touch</p>
        <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 48, fontWeight: 800, color: "var(--text)", marginBottom: 14 }}>
          Say Hello 👋
        </h1>
        <p style={{ fontSize: 17, color: "var(--muted)", maxWidth: 400, margin: "0 auto" }}>
          Have questions or feedback? We'd love to hear from you!
        </p>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px 80px", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 48, alignItems: "start" }}
        className="grid-cols-1 lg:grid-cols-2">

        {/* Info */}
        <div>
          <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 700, marginBottom: 16, color: "var(--text)" }}>
            Let's Talk 💬
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: "var(--muted)", marginBottom: 32 }}>
            Whether you have a question about our products, need help, or just want to say hi — we're ready!
          </p>
          {[
            { emoji: "📧", label: "Email", val: "hello@myshop.com" },
            { emoji: "📍", label: "Location", val: "Cairo, Egypt 🇪🇬" },
            { emoji: "⏰", label: "Hours", val: "Mon–Fri, 9am–6pm EET" },
          ].map(c => (
            <div key={c.label} style={{
              display: "flex", alignItems: "center", gap: 16, marginBottom: 16,
              padding: "16px 20px", borderRadius: 16,
              background: "#fff", border: "1px solid rgba(244,63,122,0.1)",
              boxShadow: "0 4px 16px rgba(244,63,122,0.05)",
            }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(244,63,122,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                {c.emoji}
              </div>
              <div>
                <p style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--pink)", marginBottom: 3 }}>{c.label}</p>
                <p style={{ fontSize: 14, fontWeight: 500, color: "var(--text2)" }}>{c.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div style={{ background: "#fff", borderRadius: 24, padding: "36px", border: "1px solid rgba(244,63,122,0.1)", boxShadow: "0 8px 40px rgba(244,63,122,0.08)" }}>
          {sent ? (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>💌</div>
              <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 700, marginBottom: 10, color: "var(--text)" }}>Message Sent!</h3>
              <p style={{ color: "var(--muted)", marginBottom: 28 }}>We'll get back to you as soon as possible.</p>
              <button onClick={() => { setSent(false); setForm({ name:"",email:"",subject:"",message:"" }); }} style={{
                padding: "12px 28px", borderRadius: 999, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg, #f43f7a, #ff8fab)", color: "#fff", fontWeight: 700, fontSize: 14,
              }}>
                Send Another 💖
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={labelStyle}>Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} style={inputStyle} required placeholder="Your name" />
                </div>
                <div>
                  <label style={labelStyle}>Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} style={inputStyle} required placeholder="you@email.com" />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Subject *</label>
                <input name="subject" value={form.subject} onChange={handleChange} style={inputStyle} required placeholder="What's this about?" />
              </div>
              <div>
                <label style={labelStyle}>Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={5} style={{ ...inputStyle, resize: "vertical" }} required placeholder="Tell us more…" />
              </div>
              <button type="submit" disabled={sending} style={{
                padding: "15px", borderRadius: 14, cursor: sending ? "not-allowed" : "pointer", border: "none",
                background: sending ? "rgba(244,63,122,0.4)" : "linear-gradient(135deg, #f43f7a, #ff8fab)",
                color: "#fff", fontWeight: 700, fontSize: 15,
                boxShadow: "0 6px 20px rgba(244,63,122,0.25)",
              }}>
                {sending ? "Sending…" : "Send Message 💌"}
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
