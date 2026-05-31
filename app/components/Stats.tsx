const stats = [
  { num: "6", suffix: "+", desc: "Production\nautomations shipped" },
  { num: "3", suffix: "+", desc: "Enterprise clients\nincl. MTN Uganda" },
  { num: "5", suffix: "+", desc: "Automation &\nAI platforms" },
  { num: "2", suffix: "yrs", desc: "Building for\nAfrican markets" },
];

export default function Stats() {
  return (
    <div style={{ borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)", padding: "2.5rem 0" }}>
      <div className="max-w-6xl mx-auto px-10">
        <div className="grid grid-cols-4 gap-0">
          {stats.map((s, i) => (
            <div
              key={i}
              style={{
                padding: i === 0 ? "0 2rem 0 0" : "0 2rem",
                borderRight: i < 3 ? "1px solid var(--rule)" : "none",
                textAlign: i === 0 ? "left" : "center",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "2.5rem",
                  fontWeight: 700,
                  color: "var(--ink)",
                  lineHeight: 1,
                  marginBottom: "0.35rem",
                }}
              >
                {s.num}
                <span style={{ color: "var(--gold)" }}>{s.suffix}</span>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: "0.72rem",
                  color: "var(--ink3)",
                  letterSpacing: "0.02em",
                  lineHeight: 1.5,
                  whiteSpace: "pre-line",
                }}
              >
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
