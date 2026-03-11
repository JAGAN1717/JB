import { useInView } from "../hooks";

export function AnimatedSection({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(36px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

export function GlowOrb({ size = 400, color = "rgba(0,245,160,0.1)", top, left, right, bottom, delay = "0s" }) {
  return (
    <div style={{
      position: "absolute",
      width: size, height: size,
      borderRadius: "50%",
      background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      top, left, right, bottom,
      animation: `float ${6 + Math.random() * 4}s ease-in-out infinite ${delay}`,
      pointerEvents: "none",
      zIndex: 0,
    }} />
  );
}

export function SectionHeader({ label, title, subtitle, center = false }) {
  return (
    <AnimatedSection>
      <div style={{ textAlign: center ? "center" : "left", marginBottom: 56 }}>
        <span className="section-label">{label}</span>
        <h2 className="section-title">{title}</h2>
        {subtitle && (
          <p style={{ color: "#6b7280", fontSize: 17, marginTop: 16, lineHeight: 1.7, maxWidth: center ? 500 : "100%", margin: center ? "16px auto 0" : "16px 0 0" }}>
            {subtitle}
          </p>
        )}
      </div>
    </AnimatedSection>
  );
}

export function CustomCursor() {
  return null; // handled via global CSS + JS in App.jsx
}

export function PageWrapper({ children }) {
  return (
    <div style={{
      minHeight: "100vh",
      animation: "slideUp 0.5s ease forwards",
    }}>
      {children}
    </div>
  );
}

export function Marquee({ items }) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "16px 0", background: "rgba(0,0,0,0.2)" }}>
      <div style={{ display: "flex", gap: 48, animation: "marquee 20s linear infinite", width: "max-content" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#4a5568", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#00f5a0" }}>▸</span> {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "28px 6%",
      display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
    }}>
      <div style={{ fontWeight: 800, fontSize: 18, color: "#fff" }}>
        Jagan<span style={{ color: "#00f5a0" }}>.</span>
      </div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#4a5568" }}>
        © 2025 Jagan B · React JS Developer · Chennai, TN
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        {[
          { label: "LI", href: "https://www.linkedin.com/in/jaganb-502b37229/" },
          { label: "GH", href: "#" },
          { label: "ML", href: "mailto:jagan7162000@gmail.com" },
        ].map(l => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={{
            width: 34, height: 34, borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#6b7280", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600,
            textDecoration: "none", transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#00f5a0"; e.currentTarget.style.color = "#00f5a0"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#6b7280"; }}
          >{l.label}</a>
        ))}
      </div>
    </footer>
  );
}
