import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useScrolled, useScrollProgress } from "../hooks";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const progress = useScrollProgress();
  const location = useLocation();

  return (
    <>
      {/* Scroll progress bar */}
      <div style={{
        position: "fixed", top: 0, left: 0, zIndex: 200,
        height: "2px", width: `${progress}%`,
        background: "linear-gradient(90deg, #00f5a0, #00d4ff, #7c6aff)",
        transition: "width 0.1s",
      }} />

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 6%", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(7,10,18,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.4s ease",
      }}>
        {/* Logo */}
        <NavLink to="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg, #00f5a0, #00d4ff)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 800, fontSize: 16, color: "#070a12",
            }}>JB</div>
            <span style={{ fontWeight: 800, fontSize: 18, color: "#fff", letterSpacing: -0.5 }}>
              Jagan<span style={{ color: "#00f5a0" }}>.</span>
            </span>
          </div>
        </NavLink>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} style={({ isActive }) => ({
              textDecoration: "none",
              padding: "6px 14px",
              borderRadius: 8,
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: 0.3,
              color: isActive ? "#00f5a0" : "#9ca3b0",
              background: isActive ? "rgba(0,245,160,0.08)" : "transparent",
              transition: "all 0.2s",
              border: isActive ? "1px solid rgba(0,245,160,0.2)" : "1px solid transparent",
            })}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="mailto:jagan7162000@gmail.com" style={{ textDecoration: "none" }}>
            <button className="btn-primary" style={{ padding: "9px 22px", fontSize: 13 }}>
              Hire Me ↗
            </button>
          </a>
          {/* Mobile menu btn */}
          <button onClick={() => setOpen(!open)} style={{
            display: "none", background: "none", border: "none", cursor: "pointer",
            color: "#fff", fontSize: 22, padding: 4,
          }} className="mobile-menu-btn">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: "rgba(7,10,18,0.98)",
          backdropFilter: "blur(20px)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 24,
          paddingTop: 64,
        }}>
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                textDecoration: "none",
                fontSize: 32, fontWeight: 800, letterSpacing: -1,
                color: isActive ? "#00f5a0" : "#e8eaf0",
                transition: "color 0.2s",
              })}>
              {label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}
