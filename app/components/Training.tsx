const topics = [
  "Workflow design with n8n, Make & Zapier",
  "AI tools applied to real workplace problems",
  "Agentic AI and automation agents",
  "API integration & webhook fundamentals",
  "Building bots for Telegram & WhatsApp",
  "Connecting CRMs, payments & databases",
  "No-code / low-code productivity systems",
  "Designing AI-powered business workflows",
];

export default function Training() {
  return (
    <section id="training" style={{ padding: "6rem 0" }}>
      <div className="max-w-6xl mx-auto px-10">
        <div className="flex items-center gap-3 mb-2">
          <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: "0.7rem", letterSpacing: "0.12em", color: "var(--gold)", textTransform: "uppercase" }}>
            Training
          </span>
          <span style={{ width: 40, height: 1, background: "var(--gold)", display: "inline-block" }} />
        </div>
        <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem,3.5vw,2.75rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--ink)", marginBottom: "1rem" }}>
          I also teach
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--ink3)", lineHeight: 1.8, maxWidth: 560, marginBottom: "3.5rem" }}>
          Available to join trainer networks and deliver practical AI &amp; automation training to teams, bootcamps, and individuals.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          {/* Topics list */}
          <div>
            {topics.map((topic, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "1rem",
                  padding: "1.1rem 0",
                  borderBottom: "1px solid var(--rule2)",
                  borderTop: i === 0 ? "1px solid var(--rule2)" : "none",
                }}
              >
                <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: "0.65rem", color: "var(--gold)", minWidth: 24, letterSpacing: "0.04em" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ fontSize: "0.88rem", color: "var(--ink2)", lineHeight: 1.5 }}>{topic}</span>
              </div>
            ))}
          </div>

          {/* Callout */}
          <div style={{ background: "var(--ink)", borderRadius: 12, padding: "2.5rem" }}>
            <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.2, color: "#fff", marginBottom: "1rem" }}>
              Practical training that produces real results
            </h3>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.85, marginBottom: "1rem" }}>
              I teach automation the way I learned it — by building things. Sessions focus on real tools, real workflows, and real business problems.
            </p>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              Comfortable with non-technical learners and developers alike. I adapt depth and pace to the room.
            </p>
            <a
              href="#contact"
              style={{
                display: "inline-block",
                background: "var(--gold)",
                color: "var(--ink)",
                padding: "12px 24px",
                borderRadius: 4,
                fontSize: "0.82rem",
                fontWeight: 700,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                textDecoration: "none",
                fontFamily: "var(--font-jetbrains)",
              }}
            >
              Book a session
            </a>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: "1.25rem", fontFamily: "var(--font-jetbrains)", fontSize: "0.68rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", animation: "blink 2s ease-in-out infinite", display: "inline-block" }} />
              Currently accepting training enquiries
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
