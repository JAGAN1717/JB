import { useState } from "react";
import { AnimatedSection, GlowOrb, PageWrapper, SectionHeader } from "../components";
import { SKILLS } from "../data";
import { useInView } from "../hooks";

function SkillBar({ name, level, color, delay }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ marginBottom: 18, opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(-20px)", transition: `all 0.6s ease ${delay}s` }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{name}</span>
        <span className="mono" style={{ fontSize: 12, color: "#6b7280" }}>{level}%</span>
      </div>
      <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: inView ? `${level}%` : "0%",
          background: `linear-gradient(90deg, ${color}, ${color}99)`,
          borderRadius: 3,
          transition: `width 1.2s ease ${delay + 0.2}s`,
          boxShadow: `0 0 8px ${color}60`,
        }} />
      </div>
    </div>
  );
}

const CAT_COLORS = {
  Frontend: "#00f5a0",
  Backend: "#7c6aff",
  "API & Auth": "#00d4ff",
  Tools: "#ffd93d",
};

const TOOLS_DISPLAY = [
  { name: "VS Code", icon: "💻" }, { name: "Git", icon: "🌿" }, { name: "GitHub", icon: "🐙" },
  { name: "Chrome DevTools", icon: "🔍" }, { name: "Jira", icon: "📋" }, { name: "NPM", icon: "📦" },
  { name: "Postman", icon: "📮" }, { name: "Figma", icon: "🎨" },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("Frontend");
  const categories = Object.keys(SKILLS);

  return (
    <PageWrapper>
      <section style={{ padding: "120px 6% 100px", position: "relative", overflow: "hidden" }}>
        <GlowOrb size={400} color="rgba(124,106,255,0.08)" top="10%" right="0%" />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionHeader label="02. SKILLS" title={<>Technical<br /><span style={{ color: "#00f5a0" }}>Arsenal</span></>} subtitle="Technologies and tools I use to build great products." />

          {/* Tab switcher */}
          <AnimatedSection>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveTab(cat)} style={{
                  padding: "8px 20px", borderRadius: 8, fontFamily: "'Syne', sans-serif",
                  fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.2s",
                  background: activeTab === cat ? `${CAT_COLORS[cat]}18` : "rgba(255,255,255,0.03)",
                  color: activeTab === cat ? CAT_COLORS[cat] : "#6b7280",
                  border: activeTab === cat ? `1.5px solid ${CAT_COLORS[cat]}50` : "1.5px solid rgba(255,255,255,0.07)",
                }}>
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Skill bars for active tab */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 80, alignItems: "start" }}>
            <AnimatedSection>
              <div className="card" style={{ padding: 32 }}>
                <div className="mono" style={{ fontSize: 11, color: CAT_COLORS[activeTab], letterSpacing: 2, marginBottom: 24 }}>
                  {activeTab.toUpperCase()} PROFICIENCY
                </div>
                {SKILLS[activeTab].map((skill, i) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} color={CAT_COLORS[activeTab]} delay={i * 0.08} />
                ))}
              </div>
            </AnimatedSection>

            {/* All skills as pills */}
            <AnimatedSection delay={0.1}>
              <div>
                {categories.map((cat) => (
                  <div key={cat} style={{ marginBottom: 32 }}>
                    <div className="mono" style={{ fontSize: 11, color: CAT_COLORS[cat], letterSpacing: 2, marginBottom: 14 }}>{cat.toUpperCase()}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {SKILLS[cat].map(s => (
                        <span key={s.name} style={{
                          padding: "6px 14px", borderRadius: 6, fontSize: 13,
                          fontFamily: "'JetBrains Mono', monospace",
                          background: `${CAT_COLORS[cat]}10`,
                          color: CAT_COLORS[cat],
                          border: `1px solid ${CAT_COLORS[cat]}30`,
                          transition: "all 0.2s", cursor: "default",
                        }}
                          onMouseEnter={e => { e.currentTarget.style.background = `${CAT_COLORS[cat]}20`; e.currentTarget.style.boxShadow = `0 0 12px ${CAT_COLORS[cat]}30`; }}
                          onMouseLeave={e => { e.currentTarget.style.background = `${CAT_COLORS[cat]}10`; e.currentTarget.style.boxShadow = "none"; }}
                        >{s.name}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Tools grid */}
          <AnimatedSection>
            <div style={{ marginBottom: 32 }}>
              <span className="section-label">TOOLS & WORKFLOW</span>
              <h3 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -1, marginTop: 8 }}>Dev Environment</h3>
            </div>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 16 }}>
            {TOOLS_DISPLAY.map((tool, i) => (
              <AnimatedSection key={tool.name} delay={i * 0.06}>
                <div className="card" style={{ padding: "20px 16px", textAlign: "center", cursor: "default" }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{tool.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{tool.name}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
