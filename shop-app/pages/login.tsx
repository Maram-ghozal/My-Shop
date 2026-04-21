import Head from "next/head";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Login() {
  const router = useRouter();
  const [tab, setTab] = useState<"login"|"register">("login");
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value })); setError("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError("");
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: form.username, password: form.password, expiresInMins: 30 }),
      });
      const data = await res.json();
      if (data.token) { alert(`Welcome back, ${data.firstName}! 💖`); router.push("/"); }
      else setError(data.message || "Invalid credentials. Try: emilys / emilyspass");
    } catch { setError("Login failed. Please try again."); }
    finally { setLoading(false); }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    alert("Registration simulated!\nUse: emilys / emilyspass to test login.");
    setTab("login"); setLoading(false);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "13px 16px", borderRadius: 12,
    border: "1.5px solid rgba(244,63,122,0.15)", background: "var(--bg2)",
    color: "var(--text)", fontSize: 14, fontFamily: "Outfit, sans-serif",
  };
  const labelStyle: React.CSSProperties = { fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 7, display: "block" };

  return (
    <>
      <Head><title>Login — My Shop</title></Head>

      <div style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px",
        background: "linear-gradient(150deg, #fff5f7 0%, #fdf8f6 50%, #fff0f8 100%)",
        position: "relative", overflow: "hidden",
      }}>
        {/* Blobs */}
        <div style={{ position: "absolute", top: -100, right: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,63,122,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -80, left: -60, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,143,171,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ width: "100%", maxWidth: 440, position: "relative" }}>
          {/* Logo */}
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 56, height: 56, borderRadius: 18,
              background: "linear-gradient(135deg, #f43f7a, #ff8fab)",
              boxShadow: "0 8px 24px rgba(244,63,122,0.35)",
              marginBottom: 14,
            }}>
              <span style={{ color: "#fff", fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 24 }}>M</span>
            </div>
            <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 800, color: "var(--text)", marginBottom: 6 }}>
              My <span style={{ color: "var(--pink)" }}>Shop</span>
            </h1>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>Welcome back! Sign in to continue.</p>
          </div>

          <div style={{ background: "#fff", borderRadius: 24, padding: "36px", border: "1px solid rgba(244,63,122,0.1)", boxShadow: "0 16px 60px rgba(244,63,122,0.12)" }}>
            {/* Tabs */}
            <div style={{ display: "flex", background: "var(--bg2)", borderRadius: 14, padding: 4, marginBottom: 28 }}>
              {(["login","register"] as const).map(t => (
                <button key={t} onClick={() => { setTab(t); setError(""); }} style={{
                  flex: 1, padding: "10px", borderRadius: 10, border: "none", cursor: "pointer",
                  fontWeight: 600, fontSize: 14, transition: "all 0.25s",
                  background: tab === t ? "linear-gradient(135deg, #f43f7a, #ff8fab)" : "transparent",
                  color: tab === t ? "#fff" : "var(--muted)",
                  boxShadow: tab === t ? "0 4px 12px rgba(244,63,122,0.25)" : "none",
                  textTransform: "capitalize",
                }}>
                  {t === "login" ? "Sign In" : "Register"}
                </button>
              ))}
            </div>

            {error && (
              <div style={{ marginBottom: 20, padding: "12px 16px", borderRadius: 12, background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.15)", color: "#ef4444", fontSize: 13 }}>
                {error}
              </div>
            )}

            {tab === "login" ? (
              <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div>
                  <label style={labelStyle}>Username</label>
                  <input name="username" value={form.username} onChange={handleChange} style={inputStyle} required placeholder="emilys" />
                </div>
                <div>
                  <label style={labelStyle}>Password</label>
                  <input type="password" name="password" value={form.password} onChange={handleChange} style={inputStyle} required placeholder="••••••••" />
                </div>
                <div style={{ textAlign: "right" }}>
                  <button type="button" style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "var(--pink)", fontWeight: 600 }}>
                    Forgot password?
                  </button>
                </div>
                <button type="submit" disabled={loading} style={{
                  padding: "15px", borderRadius: 14, border: "none", cursor: loading ? "not-allowed" : "pointer",
                  background: loading ? "rgba(244,63,122,0.4)" : "linear-gradient(135deg, #f43f7a, #ff8fab)",
                  color: "#fff", fontWeight: 700, fontSize: 15,
                  boxShadow: "0 6px 20px rgba(244,63,122,0.3)",
                }}>
                  {loading ? "Signing in…" : "Sign In 💖"}
                </button>
                <p style={{ textAlign: "center", fontSize: 12, color: "var(--muted)" }}>
                  Demo: <span style={{ color: "var(--pink)", fontWeight: 600 }}>emilys</span> / <span style={{ color: "var(--pink)", fontWeight: 600 }}>emilyspass</span>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div>
                  <label style={labelStyle}>Username</label>
                  <input name="username" value={form.username} onChange={handleChange} style={inputStyle} required placeholder="Choose username" />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} style={inputStyle} required placeholder="you@email.com" />
                </div>
                <div>
                  <label style={labelStyle}>Password</label>
                  <input type="password" name="password" value={form.password} onChange={handleChange} style={inputStyle} required placeholder="Min 8 characters" />
                </div>
                <button type="submit" disabled={loading} style={{
                  padding: "15px", borderRadius: 14, border: "none", cursor: loading ? "not-allowed" : "pointer",
                  background: loading ? "rgba(244,63,122,0.4)" : "linear-gradient(135deg, #f43f7a, #ff8fab)",
                  color: "#fff", fontWeight: 700, fontSize: 15,
                  boxShadow: "0 6px 20px rgba(244,63,122,0.3)",
                }}>
                  {loading ? "Creating…" : "Create Account ✨"}
                </button>
              </form>
            )}
          </div>

          <p style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: "var(--muted)" }}>
            <Link href="/" style={{ color: "var(--pink)", textDecoration: "none", fontWeight: 500 }}>← Back to Home</Link>
          </p>
        </div>
      </div>
    </>
  );
}
