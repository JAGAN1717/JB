import { useState } from "react";
import { AnimatedSection, GlowOrb, PageWrapper, SectionHeader } from "../components";
import { CONTACT } from "../data";

const CONTACT_ITEMS = [
  { icon: "✉️", label: "Email", value: "jagan7162000@gmail.com", href: "mailto:jagan7162000@gmail.com", color: "#00f5a0" },
  { icon: "📞", label: "Phone", value: "9092484971", href: "tel:9092484971", color: "#7c6aff" },
  { icon: "💼", label: "LinkedIn", value: "jaganb-502b37229", href: "https://www.linkedin.com/in/jaganb-502b37229/", color: "#00d4ff" },
  { icon: "📍", label: "Location", value: "Chennai, Tamil Nadu", href: null, color: "#ffd93d" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputStyle = (field) => ({
    width: "100%",
    background: focused === field ? "rgba(0,245,160,0.04)" : "rgba(255,255,255,0.03)",
    border: focused === field ? "1.5px solid rgba(0,245,160,0.5)" : "1.5px solid rgba(255,255,255,0.08)",
    borderRadius: 10, padding: "14px 18px",
    color: "#e8eaf0", fontFamily: "'Syne', sans-serif", fontSize: 15, outline: "none",
    transition: "all 0.25s", boxShadow: focused === field ? "0 0 20px rgba(0,245,160,0.08)" : "none",
  });

  return (
    <PageWrapper>
      <section style={{ padding: "120px 6% 100px", position: "relative", overflow: "hidden" }}>
        <GlowOrb size={400} color="rgba(0,245,160,0.08)" top="10%" right="-5%" />
        <GlowOrb size={300} color="rgba(124,106,255,0.07)" bottom="15%" left="-5%" delay="2s" />

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionHeader center label="05. CONTACT" title={<>Let's Build<br /><span style={{ color: "#00f5a0" }}>Together</span></>} subtitle="Open to new opportunities, freelance projects, and collaborations." />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 32, alignItems: "start" }}>
            {/* Left info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {CONTACT_ITEMS.map((c, i) => (
                <AnimatedSection key={c.label} delay={i * 0.08}>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                      <div className="card" style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, borderLeft: `3px solid ${c.color}` }}>
                        <div style={{ fontSize: 24 }}>{c.icon}</div>
                        <div>
                          <div className="mono" style={{ fontSize: 10, color: "#6b7280", letterSpacing: 2, marginBottom: 3 }}>{c.label.toUpperCase()}</div>
                          <div style={{ fontWeight: 600, color: c.color, fontSize: 14 }}>{c.value}</div>
                        </div>
                      </div>
                    </a>
                  ) : (
                    <div className="card" style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, borderLeft: `3px solid ${c.color}` }}>
                      <div style={{ fontSize: 24 }}>{c.icon}</div>
                      <div>
                        <div className="mono" style={{ fontSize: 10, color: "#6b7280", letterSpacing: 2, marginBottom: 3 }}>{c.label.toUpperCase()}</div>
                        <div style={{ fontWeight: 600, color: c.color, fontSize: 14 }}>{c.value}</div>
                      </div>
                    </div>
                  )}
                </AnimatedSection>
              ))}

              <AnimatedSection delay={0.4}>
                <div className="card" style={{ padding: 24, marginTop: 8 }}>
                  <div className="mono" style={{ fontSize: 10, color: "#00f5a0", letterSpacing: 2, marginBottom: 16 }}>AVAILABILITY</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00f5a0" }} className="animate-pulse-glow" />
                    <span style={{ fontWeight: 700, color: "#00f5a0" }}>Available for Work</span>
                  </div>
                  <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>Open to full-time roles, contract work, and exciting product teams.</p>
                </div>
              </AnimatedSection>
            </div>

            {/* Form */}
            <AnimatedSection delay={0.1}>
              <div className="card" style={{ padding: 40 }}>
                <div className="mono" style={{ fontSize: 11, color: "#00f5a0", letterSpacing: 2, marginBottom: 28 }}>SEND A MESSAGE</div>

                {sent && (
                  <div style={{
                    background: "rgba(0,245,160,0.1)", border: "1px solid rgba(0,245,160,0.3)",
                    borderRadius: 10, padding: "14px 18px", marginBottom: 24,
                    color: "#00f5a0", fontWeight: 600, textAlign: "center",
                    animation: "slideUp 0.4s ease",
                  }}>
                    ✅ Message sent! I'll get back to you soon.
                  </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#6b7280", marginBottom: 8, letterSpacing: 1 }}>YOUR NAME *</label>
                      <input
                        style={inputStyle("name")}
                        placeholder="John Doe"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#6b7280", marginBottom: 8, letterSpacing: 1 }}>EMAIL *</label>
                      <input
                        style={inputStyle("email")}
                        placeholder="you@example.com"
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        onFocus={() => setFocused("email")}
                        onBlur={() => setFocused(null)}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#6b7280", marginBottom: 8, letterSpacing: 1 }}>SUBJECT</label>
                    <input
                      style={inputStyle("subject")}
                      placeholder="Project Collaboration / Job Opportunity"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      onFocus={() => setFocused("subject")}
                      onBlur={() => setFocused(null)}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#6b7280", marginBottom: 8, letterSpacing: 1 }}>MESSAGE *</label>
                    <textarea
                      style={{ ...inputStyle("message"), resize: "vertical", minHeight: 140 }}
                      placeholder="Tell me about your project or opportunity..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                    />
                  </div>

                  <button className="btn-primary" onClick={handleSubmit} style={{ width: "100%", padding: 16, fontSize: 15, marginTop: 4 }}>
                    Send Message →
                  </button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
