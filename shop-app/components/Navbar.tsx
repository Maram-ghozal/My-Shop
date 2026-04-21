import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/news", label: "News" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? router.pathname === "/" : router.pathname.startsWith(href);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(253,248,246,0.92)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(244,63,122,0.1)",
      boxShadow: "0 2px 24px rgba(244,63,122,0.06)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 12,
            background: "linear-gradient(135deg, #f43f7a, #ff8fab)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 14px rgba(244,63,122,0.35)",
          }}>
            <span style={{ color: "#fff", fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 17 }}>M</span>
          </div>
          <span style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 20, color: "#1a0a12" }}>
            My <span style={{ color: "var(--pink)" }}>Shop</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="hidden md:flex">
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{
              padding: "8px 18px", borderRadius: 999, fontSize: 14, fontWeight: 500,
              textDecoration: "none", transition: "all 0.2s",
              background: isActive(l.href) ? "linear-gradient(135deg, #f43f7a, #ff8fab)" : "transparent",
              color: isActive(l.href) ? "#fff" : "var(--text2)",
              boxShadow: isActive(l.href) ? "0 4px 14px rgba(244,63,122,0.3)" : "none",
            }}>
              {l.label}
            </Link>
          ))}

          {/* Cart */}
          <Link href="/cart" style={{ position: "relative", textDecoration: "none", marginLeft: 8 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: isActive("/cart") ? "linear-gradient(135deg, #f43f7a, #ff8fab)" : "rgba(244,63,122,0.08)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
              transition: "all 0.2s",
            }}>
              🛍️
            </div>
            {count > 0 && (
              <span style={{
                position: "absolute", top: -4, right: -4,
                background: "linear-gradient(135deg, #f43f7a, #ff8fab)",
                color: "#fff", borderRadius: "50%", width: 18, height: 18,
                fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 2px 8px rgba(244,63,122,0.5)",
              }}>
                {count}
              </span>
            )}
          </Link>

          <Link href="/login" style={{
            marginLeft: 6, padding: "9px 22px", borderRadius: 999,
            fontSize: 14, fontWeight: 600, textDecoration: "none",
            background: "transparent", color: "var(--pink)",
            border: "1.5px solid var(--pink)", transition: "all 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--pink)"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--pink)"; }}>
            Login
          </Link>
        </div>

        {/* Mobile: cart icon + burger */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }} className="md:hidden">
          <Link href="/cart" style={{ position: "relative", textDecoration: "none" }}>
            <span style={{ fontSize: 22 }}>🛍️</span>
            {count > 0 && (
              <span style={{
                position: "absolute", top: -4, right: -4,
                background: "var(--pink)", color: "#fff", borderRadius: "50%",
                width: 16, height: 16, fontSize: 9, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>{count}</span>
            )}
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: 6 }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: "block", width: 22, height: 2, borderRadius: 2,
                background: menuOpen ? "var(--pink)" : "var(--text2)", transition: "all 0.2s",
                transform: menuOpen && i===0 ? "rotate(45deg) translate(5px,5px)" : menuOpen && i===2 ? "rotate(-45deg) translate(5px,-5px)" : "none",
                opacity: menuOpen && i===1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ padding: "12px 24px 20px", borderTop: "1px solid rgba(244,63,122,0.1)", background: "rgba(253,248,246,0.97)", display: "flex", flexDirection: "column", gap: 4 }}>
          {[...links, { href: "/cart", label: "Cart 🛍️" }, { href: "/login", label: "Login" }].map(l => (
            <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
              padding: "12px 16px", borderRadius: 12, fontSize: 15, fontWeight: 500,
              textDecoration: "none",
              color: isActive(l.href) ? "var(--pink)" : "var(--text2)",
              background: isActive(l.href) ? "rgba(244,63,122,0.08)" : "transparent",
            }}>{l.label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}
