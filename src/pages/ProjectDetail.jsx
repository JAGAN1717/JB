import { useParams, useNavigate } from "react-router-dom";
import { AnimatedSection, GlowOrb, PageWrapper } from "../components";
import { PROJECTS } from "../data";

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const proj = PROJECTS.find(p => p.slug === slug);

  if (!proj) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", gap: 16 }}>
        <div style={{ fontSize: 64 }}>404</div>
        <div style={{ color: "#6b7280" }}>Project not found</div>
        <button className="btn-outline" onClick={() => navigate("/projects")}>← Back to Projects</button>
      </div>
    );
  }

  const others = PROJECTS.filter(p => p.slug !== slug).slice(0, 2);

  return (
    <PageWrapper>
      <section style={{ padding: "120px 6% 100px", position: "relative", overflow: "hidden" }}>
        <GlowOrb size={400} color={`${proj.color}12`} top="5%" right="0%" />

        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
          {/* Back */}
          <AnimatedSection>
            <button onClick={() => navigate("/projects")} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8, padding: "8px 16px", cursor: "pointer", color: "#9ca3b0",
              fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 600, marginBottom: 40,
              display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = "#e8eaf0"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.16)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#9ca3b0"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
            >
              ← Back to Projects
            </button>
          </AnimatedSection>

          {/* Hero */}
          <AnimatedSection>
            <div style={{
              background: proj.bgColor, border: `1px solid ${proj.color}25`,
              borderRadius: 20, padding: "48px 48px 40px",
              marginBottom: 32, position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: -40, right: -40, fontSize: 160, opacity: 0.08, lineHeight: 1 }}>{proj.icon}</div>
              <div className="mono" style={{ fontSize: 11, color: proj.color, letterSpacing: 3, marginBottom: 12 }}>{proj.type.toUpperCase()}</div>
              <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 800, letterSpacing: -2, marginBottom: 16 }}>
                {proj.title}
              </h1>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                <div>
                  <div className="mono" style={{ fontSize: 10, color: "#6b7280", letterSpacing: 2, marginBottom: 4 }}>ROLE</div>
                  <div style={{ fontWeight: 600, color: proj.color }}>{proj.role}</div>
                </div>
                <div>
                  <div className="mono" style={{ fontSize: 10, color: "#6b7280", letterSpacing: 2, marginBottom: 4 }}>DURATION</div>
                  <div style={{ fontWeight: 600 }}>{proj.duration}</div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Overview */}
          <AnimatedSection delay={0.1}>
            <div className="card" style={{ padding: 36, marginBottom: 24 }}>
              <div className="mono" style={{ fontSize: 11, color: proj.color, letterSpacing: 2, marginBottom: 16 }}>OVERVIEW</div>
              <p style={{ fontSize: 16, color: "#9ca3b0", lineHeight: 1.85 }}>{proj.fullDesc}</p>
            </div>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
            {/* Features */}
            <AnimatedSection delay={0.15}>
              <div className="card" style={{ padding: 32 }}>
                <div className="mono" style={{ fontSize: 11, color: proj.color, letterSpacing: 2, marginBottom: 20 }}>KEY FEATURES</div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {proj.features.map((f, i) => (
                    <li key={i} style={{ display: "flex", gap: 12, fontSize: 14, color: "#9ca3b0", lineHeight: 1.6 }}>
                      <span style={{ color: proj.color, flexShrink: 0, marginTop: 2 }}>◆</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Tech stack */}
            <AnimatedSection delay={0.2}>
              <div className="card" style={{ padding: 32 }}>
                <div className="mono" style={{ fontSize: 11, color: proj.color, letterSpacing: 2, marginBottom: 20 }}>TECH STACK</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {proj.tags.map(t => (
                    <span key={t} style={{
                      padding: "8px 16px", borderRadius: 8, fontSize: 13,
                      fontFamily: "'JetBrains Mono', monospace", fontWeight: 500,
                      background: `${proj.color}15`, color: proj.color,
                      border: `1px solid ${proj.color}35`,
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Other projects */}
          <AnimatedSection delay={0.25}>
            <div style={{ marginTop: 64 }}>
              <div className="mono" style={{ fontSize: 11, color: "#6b7280", letterSpacing: 3, marginBottom: 24 }}>OTHER PROJECTS</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {others.map(o => (
                  <div key={o.id} className="card" style={{ padding: 24, cursor: "pointer" }} onClick={() => navigate(`/projects/${o.slug}`)}>
                    <div style={{ fontSize: 28, marginBottom: 10 }}>{o.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{o.title}</div>
                    <div style={{ color: "#6b7280", fontSize: 13 }}>{o.shortDesc}</div>
                    <div style={{ color: o.color, fontSize: 12, marginTop: 12, fontWeight: 600 }}>View →</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageWrapper>
  );
}
