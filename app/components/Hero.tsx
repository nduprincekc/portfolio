const steps = [
  { num: "01", title: "Paystack webhook received", badge: "payment.success" },
  { num: "02", title: "Airtable record updated", badge: "status → active" },
  { num: "03", title: "Gmail confirmation sent", badge: "receipt delivered" },
  { num: "04", title: "Telegram admin alert", badge: "staff notified" },
];

export default function Hero() {
  return (
    <section
      className="min-h-screen grid items-center pt-16"
      style={{
        gridTemplateColumns: "1fr",
        paddingTop: 64,
      }}
    >
      <div className="max-w-6xl mx-auto px-10 w-full grid gap-16 items-center"
        style={{ gridTemplateColumns: "1fr 420px", paddingTop: "5rem", paddingBottom: "5rem" }}>

        {/* LEFT */}
        <div>
          <div
            className="inline-flex items-center gap-3 mb-7"
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              color: "var(--gold)",
              textTransform: "uppercase",
            }}
          >
            <span style={{ width: 28, height: 1, background: "var(--gold)", display: "inline-block" }} />
            Lagos, Nigeria · Open to remote
          </div>

          <h1
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(3rem, 5vw, 4.5rem)",
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              color: "var(--ink)",
              marginBottom: "1.75rem",
            }}
          >
            AI &amp; Automation<br />
            Engineer.<br />
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>Builder.</em> Trainer.
          </h1>

          <p
            style={{
              fontSize: "1.05rem",
              color: "var(--ink2)",
              lineHeight: 1.85,
              maxWidth: 500,
              marginBottom: "2.5rem",
            }}
          >
            I design and ship automation systems, AI-powered workflows, and bots
            that solve real business problems — then teach others how to do the same.
          </p>

          <div className="flex gap-4 flex-wrap items-center">
            <a
              href="#projects"
              style={{
                background: "var(--ink)",
                color: "var(--paper)",
                padding: "14px 28px",
                borderRadius: 4,
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                textDecoration: "none",
                border: "2px solid var(--ink)",
                transition: "all 0.2s",
                fontFamily: "var(--font-jetbrains)",
              }}
            >
              View my work
            </a>
            <a
              href="#contact"
              style={{
                background: "transparent",
                color: "var(--ink)",
                padding: "14px 28px",
                borderRadius: 4,
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                textDecoration: "none",
                border: "2px solid var(--rule)",
                transition: "all 0.2s",
                fontFamily: "var(--font-jetbrains)",
              }}
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* RIGHT — workflow card */}
        <div
          style={{
            background: "#fff",
            border: "1px solid var(--rule)",
            borderRadius: 12,
            padding: "2rem",
            boxShadow: "0 4px 40px rgba(0,0,0,0.06)",
          }}
        >
          <div
            className="flex justify-between items-center pb-3 mb-4"
            style={{
              borderBottom: "1px solid var(--rule2)",
              fontFamily: "var(--font-jetbrains)",
              fontSize: "0.68rem",
              letterSpacing: "0.1em",
              color: "var(--ink3)",
              textTransform: "uppercase",
            }}
          >
            <span>Live workflow · Gym subscription</span>
            <span
              className="animate-blink"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--gold)",
                display: "inline-block",
              }}
            />
          </div>

          {steps.map((s, i) => (
            <div
              key={s.num}
              className={`step-in step-in-${i + 1} flex items-start gap-3 py-2`}
              style={{ borderBottom: "1px solid var(--rule2)" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: "0.68rem",
                  color: "var(--gold)",
                  minWidth: 20,
                  paddingTop: 2,
                }}
              >
                {s.num}
              </span>
              <div>
                <div style={{ fontSize: "0.83rem", fontWeight: 600, color: "var(--ink)" }}>
                  {s.title}
                </div>
                <span
                  style={{
                    display: "inline-block",
                    fontFamily: "var(--font-jetbrains)",
                    fontSize: "0.62rem",
                    padding: "2px 7px",
                    borderRadius: 3,
                    background: "var(--paper2)",
                    color: "var(--ink3)",
                    marginTop: 4,
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.badge}
                </span>
              </div>
            </div>
          ))}

          <div
            className="flex items-center gap-2 mt-3"
            style={{
              background: "#F0FAF4",
              borderRadius: 6,
              padding: "10px 14px",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#22C55E",
                flexShrink: 0,
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: "0.78rem",
                color: "#166534",
                letterSpacing: "0.04em",
              }}
            >
              Workflow complete · 0 human steps
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
