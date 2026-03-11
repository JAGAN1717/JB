import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatedSection, GlowOrb, PageWrapper, SectionHeader } from "../components";
import { PROJECTS } from "../data";

const FILTERS = ["All", "React", "Node.js", "MongoDB", "Next.js"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();

  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.tags.some(t => t.toLowerCase().includes(filter.toLowerCase())));

  return (
    <PageWrapper>
      <section style={{ padding: "120px 6% 100px", position: "relative", overflow: "hidden" }}>
        <GlowOrb size={400} color="rgba(0,245,160,0.07)" top="5%" right="0%" />
        <GlowOrb size={300} color="rgba(255,107,107,0.06)" bottom="20%" left="-5%" delay="2s" />

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionHeader label="04. PROJECTS" title={<>Selected<br /><span style={{ color: "#00f5a0" }}>Work</span></>} subtitle="Real-world applications built from concept to deployment." />

          {/* Filter bar */}
          <AnimatedSection>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 48 }}>
              {FILTERS.map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: "7px 18px", borderRadius: 8,
                  fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 13,
                  cursor: "pointer", transition: "all 0.2s",
                  background: filter === f ? "rgba(0,245,160,0.12)" : "rgba(255,255,255,0.03)",
                  color: filter === f ? "#00f5a0" : "#6b7280",
                  border: filter === f ? "1.5px solid rgba(0,245,160,0.4)" : "1.5px solid rgba(255,255,255,0.07)",
                }}>{f}</button>
              ))}
            </div>
          </AnimatedSection>

          {/* Projects grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {filtered.map((proj, i) => (
              <AnimatedSection key={proj.id} delay={i * 0.08}>
                <div
                  className="card"
                  onClick={() => navigate(`/projects/${proj.slug}`)}
                  onMouseEnter={() => setHovered(proj.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    padding: 0, cursor: "pointer", overflow: "hidden",
                    borderTop: `3px solid ${proj.color}`,
                    transform: hovered === proj.id ? "translateY(-6px)" : "translateY(0)",
                    boxShadow: hovered === proj.id ? `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${proj.color}18` : "none",
                    transition: "all 0.3s ease",
                  }}>
                  {/* Card header */}
                  <div style={{ padding: "28px 28px 0", background: hovered === proj.id ? proj.bgColor : "transparent", transition: "background 0.3s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                      <div style={{ fontSize: 42 }}>{proj.icon}</div>
                      <span style={{
                        padding: "4px 12px", borderRadius: 20, fontSize: 11,
                        fontFamily: "'JetBrains Mono', monospace",
                        background: `${proj.color}18`, color: proj.color,
                        border: `1px solid ${proj.color}30`,
                      }}>{proj.role}</span>
                    </div>
                    <div className="mono" style={{ fontSize: 10, color: proj.color, letterSpacing: 2, marginBottom: 8 }}>{proj.type.toUpperCase()}</div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{proj.title}</h3>
                  </div>

                  <div style={{ padding: "0 28px 28px" }}>
                    <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7, marginBottom: 20 }}>{proj.shortDesc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                      {proj.tags.map(t => (
                        <span key={t} className="tag" style={{ background: `${proj.color}15`, color: proj.color, border: `1px solid ${proj.color}30` }}>{t}</span>
                      ))}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, color: proj.color, fontSize: 13, fontWeight: 600 }}>
                      View Details <span style={{ transition: "transform 0.2s", transform: hovered === proj.id ? "translateX(4px)" : "translateX(0)" }}>→</span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
