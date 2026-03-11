import { useNavigate } from "react-router-dom";
import { useTypewriter } from "../hooks";
import { AnimatedSection, GlowOrb, Marquee, PageWrapper } from "../components";
import { PROJECTS } from "../data";

const ROLES = ["React JS Developer", "Frontend Architect", "Full Stack Developer", "UI Engineer"];
const TECH_MARQUEE = ["React.js", "Next.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Material UI", "REST APIs", "JWT Auth", "Git", "Agile/Scrum"];

export default function Home() {
  const typed = useTypewriter(ROLES);
  const navigate = useNavigate();

  return (
    <PageWrapper>
      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "80px 6% 60px", position: "relative", overflow: "hidden" }}>
        <GlowOrb size={500} color="rgba(0,245,160,0.09)" top="10%" right="-5%" delay="0s" />
        <GlowOrb size={350} color="rgba(124,106,255,0.08)" bottom="10%" left="-5%" delay="2s" />
        <GlowOrb size={200} color="rgba(0,212,255,0.07)" top="50%" left="40%" delay="1s" />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
          <AnimatedSection>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00f5a0" }} className="animate-pulse-glow" />
              <span className="mono" style={{ fontSize: 12, color: "#00f5a0", letterSpacing: 3 }}>AVAILABLE FOR WORK · CHENNAI, TN</span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 style={{ fontSize: "clamp(52px, 8vw, 96px)", fontWeight: 800, lineHeight: 1.0, letterSpacing: -3, marginBottom: 20 }}>
              Hi, I'm<br />
              <span style={{
                background: "linear-gradient(135deg, #00f5a0 0%, #00d4ff 50%, #7c6aff 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>Jagan B</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div style={{ fontSize: "clamp(18px, 2.5vw, 28px)", fontWeight: 600, color: "#9ca3b0", marginBottom: 28, height: 42, display: "flex", alignItems: "center" }}>
              <span style={{ color: "#e8eaf0" }}>{typed}</span>
              <span className="cursor-blink" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <p style={{ fontSize: 17, color: "#6b7280", lineHeight: 1.85, maxWidth: 580, marginBottom: 44 }}>
              3+ years crafting scalable, high-performance web applications. Specialized in React architecture, RESTful APIs, and building products that users love.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 64 }}>
              <button className="btn-primary" onClick={() => navigate("/projects")}>
                View My Work →
              </button>
              <button className="btn-outline" onClick={() => navigate("/contact")}>
                Let's Talk
              </button>
            </div>
          </AnimatedSection>

          {/* Stats */}
          <AnimatedSection delay={0.5}>
            <div style={{ display: "flex", gap: 0, flexWrap: "wrap" }}>
              {[
                { num: "3+", label: "Years Exp", color: "#00f5a0" },
                { num: "10+", label: "Projects", color: "#7c6aff" },
                { num: "2", label: "Companies", color: "#ff6b6b" },
                { num: "15+", label: "Tech Stack", color: "#ffd93d" },
              ].map((s, i) => (
                <div key={s.label} style={{
                  padding: "20px 40px",
                  borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                }}>
                  <div style={{ fontSize: 40, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.num}</div>
                  <div className="mono" style={{ fontSize: 11, color: "#4a5568", letterSpacing: 2, marginTop: 4 }}>{s.label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Marquee */}
      <Marquee items={TECH_MARQUEE} />

      {/* Featured Projects Preview */}
      <section style={{ padding: "100px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
              <div>
                <span className="section-label">FEATURED WORK</span>
                <h2 className="section-title">Selected Projects</h2>
              </div>
              <button className="btn-outline" style={{ padding: "10px 22px", fontSize: 13 }} onClick={() => navigate("/projects")}>
                View All →
              </button>
            </div>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {PROJECTS.slice(0, 3).map((proj, i) => (
              <AnimatedSection key={proj.id} delay={i * 0.1}>
                <div className="card" style={{
                  padding: 28, cursor: "pointer",
                  borderTop: `3px solid ${proj.color}`,
                }} onClick={() => navigate(`/projects/${proj.slug}`)}>
                  <div style={{ fontSize: 36, marginBottom: 14 }}>{proj.icon}</div>
                  <div className="mono" style={{ fontSize: 10, color: proj.color, letterSpacing: 2, marginBottom: 8 }}>
                    {proj.type.toUpperCase()}
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{proj.title}</h3>
                  <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6, marginBottom: 18 }}>{proj.shortDesc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {proj.tags.slice(0, 3).map(t => (
                      <span key={t} className="tag" style={{ background: `${proj.color}18`, color: proj.color, border: `1px solid ${proj.color}30` }}>{t}</span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: "0 6% 100px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{
              background: "linear-gradient(135deg, rgba(0,245,160,0.08) 0%, rgba(124,106,255,0.08) 100%)",
              border: "1px solid rgba(0,245,160,0.2)",
              borderRadius: 24, padding: "56px 48px",
              display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24,
              position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,245,160,0.1), transparent 70%)" }} />
              <div>
                <h3 style={{ fontSize: 32, fontWeight: 800, letterSpacing: -1, marginBottom: 8 }}>
                  Ready to build something <span style={{ color: "#00f5a0" }}>amazing?</span>
                </h3>
                <p style={{ color: "#6b7280", fontSize: 16 }}>Let's collaborate and bring your idea to life.</p>
              </div>
              <button className="btn-primary" style={{ fontSize: 16, padding: "16px 36px" }} onClick={() => navigate("/contact")}>
                Start a Conversation →
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageWrapper>
  );
}
