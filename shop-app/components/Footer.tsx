import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      background: "linear-gradient(135deg, #fff0f3 0%, #fdf8f6 100%)",
      borderTop: "1px solid rgba(244,63,122,0.1)",
      marginTop: 0,
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: "linear-gradient(135deg, #f43f7a, #ff8fab)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ color: "#fff", fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 16 }}>M</span>
              </div>
              <span style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 18, color: "#1a0a12" }}>
                My <span style={{ color: "var(--pink)" }}>Shop</span>
              </span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--muted)" }}>
              Your favourite destination for curated products from top brands around the world.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)", marginBottom: 16 }}>Navigate</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[{href:"/",l:"Home"},{href:"/products",l:"Products"},{href:"/contact",l:"Contact Us"},{href:"/login",l:"Login"}].map(({href,l}) => (
                <Link key={href} href={href} style={{ fontSize: 14, color: "var(--text2)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--pink)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text2)")}>
                  {l}
                </Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pink)", marginBottom: 16 }}>Data</h4>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>
              Powered by{" "}
              <a href="https://dummyjson.com" target="_blank" rel="noreferrer"
                style={{ color: "var(--pink)", fontWeight: 600, textDecoration: "none" }}>
                DummyJSON API
              </a>
              <br />Built with Next.js & Tailwind
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: 40, paddingTop: 24,
          borderTop: "1px solid rgba(244,63,122,0.1)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 8,
        }}>
          <p style={{ fontSize: 12, color: "var(--muted)" }}>© 2025 My Shop. All rights reserved.</p>
          <div style={{ display: "flex", gap: 6 }}>
            {["💖", "🛍️", "✨"].map((e,i) => (
              <span key={i} style={{ fontSize: 16 }}>{e}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
