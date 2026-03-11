import { useNavigate } from "react-router-dom";
import { AnimatedSection, GlowOrb, PageWrapper, SectionHeader } from "../components";

const HIGHLIGHTS = [
  { icon: "⚡", title: "Performance First", desc: "Code splitting, lazy loading, and memoization to build blazing fast apps." },
  { icon: "🎨", title: "UI Craftsman", desc: "Pixel-perfect components with smooth animations and responsive layouts." },
  { icon: "🔗", title: "API Integration", desc: "Seamless REST API integration with robust auth and error handling." },
  { icon: "🤝", title: "Team Player", desc: "Agile collaborator with strong Git workflow and QA communication skills." },
];

const TIMELINE = [
  { year: "2017–2020", title: "BSc Computer Science", sub: "Nazareth College of Arts & Science", color: "#ffd93d" },
  { year: "Nov 2022", title: "Joined Vriksha Techno Solution", sub: "Full Stack Developer", color: "#7c6aff" },
  { year: "Mar 2024", title: "Joined Fusion My Business", sub: "React Frontend Developer", color: "#00f5a0" },
  { year: "Present", title: "Growing & Building", sub: "Open to new challenges", color: "#00d4ff" },
];

export default function About() {
  const navigate = useNavigate();
  return (
    <PageWrapper>
      <section style={{ padding: "120px 6% 100px", position: "relative", overflow: "hidden" }}>
        <GlowOrb size={400} color="rgba(0,245,160,0.08)" top="5%" right="0%" />
        <GlowOrb size={300} color="rgba(124,106,255,0.07)" bottom="20%" left="-5%" delay="3s" />

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionHeader label="01. ABOUT ME" title={<>The Developer<br /><span style={{ color: "#00f5a0" }}>Behind the Code</span></>} />

          {/* Bio grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 80, alignItems: "start" }}>
            <AnimatedSection>
              <div>
                <p style={{ fontSize: 17, color: "#9ca3b0", lineHeight: 1.9, marginBottom: 20 }}>
                  I'm <strong style={{ color: "#e8eaf0" }}>Jagan B</strong>, a React JS Developer based in Chennai, Tamil Nadu with 3+ years of experience building scalable, high-performance web applications.
                </p>
                <p style={{ fontSize: 17, color: "#9ca3b0", lineHeight: 1.9, marginBottom: 20 }}>
                  I specialize in <strong style={{ color: "#00f5a0" }}>frontend architecture</strong>, reusable component development, RESTful API integration, and role-based access control systems. I've delivered CRM, booking, e-commerce, and real estate platforms from scratch.
                </p>
                <p style={{ fontSize: 17, color: "#9ca3b0", lineHeight: 1.9, marginBottom: 32 }}>
                  I'm passionate about clean, maintainable code, performance optimization, and collaborating effectively with cross-functional teams in Agile environments.
                </p>
                <div style={{ display: "flex", gap: 12 }}>
                  <button className="btn-primary" onClick={() => navigate("/contact")}>Get In Touch</button>
                  <button className="btn-outline" onClick={() => navigate("/projects")}>My Work</button>
                </div>
              </div>
            </AnimatedSection>

            {/* Info card */}
            <AnimatedSection delay={0.15}>
              <div className="card" style={{ padding: 32 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#00f5a0", marginBottom: 24, letterSpacing: 2 }}>QUICK INFO</div>
                {[
                  ["Name", "Jagan B"],
                  ["Role", "React JS Developer"],
                  ["Location", "Chennai, Tamil Nadu"],
                  ["Experience", "3+ Years"],
                  ["Education", "BSc Computer Science"],
                  ["Email", "jagan7162000@gmail.com"],
                  ["Phone", "9092484971"],
                  ["Status", "✅ Available for Work"],
                ].map(([key, val]) => (
                  <div key={key} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: 14, flexWrap: "wrap", gap: 8 }}>
                    <span style={{ color: "#6b7280", fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{key}</span>
                    <span style={{ color: "#e8eaf0", fontWeight: 600, textAlign: "right" }}>{val}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Highlights */}
          <AnimatedSection>
            <div style={{ marginBottom: 56 }}>
              <span className="section-label">WHAT I BRING</span>
              <h3 style={{ fontSize: 32, fontWeight: 800, letterSpacing: -1, marginTop: 8 }}>My Strengths</h3>
            </div>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20, marginBottom: 80 }}>
            {HIGHLIGHTS.map((h, i) => (
              <AnimatedSection key={h.title} delay={i * 0.1}>
                <div className="card" style={{ padding: 28 }}>
                  <div style={{ fontSize: 36, marginBottom: 16 }}>{h.icon}</div>
                  <h4 style={{ fontWeight: 700, fontSize: 17, marginBottom: 10 }}>{h.title}</h4>
                  <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.7 }}>{h.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Timeline */}
          <AnimatedSection>
            <div style={{ marginBottom: 40 }}>
              <span className="section-label">JOURNEY</span>
              <h3 style={{ fontSize: 32, fontWeight: 800, letterSpacing: -1, marginTop: 8 }}>My Timeline</h3>
            </div>
          </AnimatedSection>
          <div style={{ position: "relative", paddingLeft: 32 }}>
            <div style={{ position: "absolute", left: 7, top: 0, bottom: 0, width: 2, background: "rgba(255,255,255,0.08)" }} />
            {TIMELINE.map((t, i) => (
              <AnimatedSection key={t.year} delay={i * 0.1}>
                <div style={{ position: "relative", marginBottom: 36 }}>
                  <div style={{ position: "absolute", left: -29, top: 4, width: 12, height: 12, borderRadius: "50%", background: t.color, boxShadow: `0 0 12px ${t.color}` }} />
                  <div className="mono" style={{ fontSize: 11, color: t.color, letterSpacing: 2, marginBottom: 4 }}>{t.year}</div>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>{t.title}</div>
                  <div style={{ color: "#6b7280", fontSize: 14, marginTop: 2 }}>{t.sub}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
