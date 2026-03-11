import { useState } from "react";
import { AnimatedSection, GlowOrb, PageWrapper, SectionHeader } from "../components";
import { EXPERIENCES } from "../data";

export default function Experience() {
  const [active, setActive] = useState(0);
  const exp = EXPERIENCES[active];

  return (
    <PageWrapper>
      <section style={{ padding: "120px 6% 100px", position: "relative", overflow: "hidden" }}>
        <GlowOrb size={350} color="rgba(0,245,160,0.07)" top="10%" right="0%" />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionHeader label="03. EXPERIENCE" title={<>Work<br /><span style={{ color: "#00f5a0" }}>History</span></>} subtitle="Companies I've contributed to and grown with." />

          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 24, alignItems: "start" }}>
            {/* Sidebar tabs */}
            <AnimatedSection>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {EXPERIENCES.map((e, i) => (
                  <button key={e.id} onClick={() => setActive(i)} style={{
                    background: active === i ? `${e.color}12` : "rgba(255,255,255,0.02)",
                    border: active === i ? `1px solid ${e.color}40` : "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 12, padding: "18px 20px",
                    cursor: "pointer", textAlign: "left", transition: "all 0.25s",
                    borderLeft: active === i ? `3px solid ${e.color}` : "3px solid transparent",
                  }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: active === i ? e.color : "#e8eaf0", marginBottom: 4 }}>
                      {e.company}
                    </div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#6b7280", marginBottom: 6 }}>{e.period}</div>
                    <span style={{
                      padding: "3px 10px", borderRadius: 20, fontSize: 10,
                      fontFamily: "'JetBrains Mono', monospace",
                      background: e.type === "Current" ? "rgba(0,245,160,0.12)" : "rgba(255,255,255,0.06)",
                      color: e.type === "Current" ? "#00f5a0" : "#6b7280",
                      border: e.type === "Current" ? "1px solid rgba(0,245,160,0.3)" : "1px solid rgba(255,255,255,0.08)",
                    }}>{e.type}</span>
                  </button>
                ))}

                {/* Education card */}
                <div className="card" style={{ padding: 20, marginTop: 8 }}>
                  <div className="mono" style={{ fontSize: 10, color: "#ffd93d", letterSpacing: 2, marginBottom: 10 }}>EDUCATION</div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>BSc Computer Science</div>
                  <div style={{ color: "#6b7280", fontSize: 12, lineHeight: 1.5 }}>Nazareth College of Arts & Science</div>
                  <div className="mono" style={{ fontSize: 11, color: "#ffd93d", marginTop: 8 }}>2017 – 2020</div>
                </div>
              </div>
            </AnimatedSection>

            {/* Detail panel */}
            <AnimatedSection delay={0.1}>
              <div className="card" style={{ padding: 36, borderLeft: `3px solid ${exp.color}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
                  <div>
                    <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -1, marginBottom: 6 }}>{exp.company}</h2>
                    <div style={{ color: exp.color, fontFamily: "'JetBrains Mono', monospace", fontSize: 15 }}>{exp.role}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="mono" style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>{exp.period}</div>
                    <div className="mono" style={{ fontSize: 12, color: exp.color }}>{exp.duration}</div>
                    <div className="mono" style={{ fontSize: 11, color: "#4a5568", marginTop: 4 }}>📍 {exp.location}</div>
                  </div>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <div className="mono" style={{ fontSize: 11, color: "#6b7280", letterSpacing: 2, marginBottom: 16 }}>RESPONSIBILITIES</div>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                    {exp.points.map((pt, i) => (
                      <li key={i} style={{ display: "flex", gap: 14, fontSize: 15, color: "#9ca3b0", lineHeight: 1.7 }}>
                        <span style={{ color: exp.color, marginTop: 4, flexShrink: 0, fontSize: 10 }}>◆</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="mono" style={{ fontSize: 11, color: "#6b7280", letterSpacing: 2, marginBottom: 14 }}>TECH USED</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {exp.tech.map(t => (
                      <span key={t} className="tag" style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}35` }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
