"use client";
import Link from "next/link";

const skills = [
  {
    icon: "⚡",
    title: "Automation & Workflow",
    desc: "End-to-end business process automation with real webhook and API integration.",
    tags: ["n8n", "Make", "Zapier", "Power Automate"],
  },
  {
    icon: "🤖",
    title: "AI & Agentic Systems",
    desc: "AI-powered workflows and automation agents using LLM APIs in real contexts.",
    tags: ["Claude API", "OpenAI", "Groq", "AI Agents"],
  },
  {
    icon: "🛠",
    title: "Backend & APIs",
    desc: "REST APIs, database schemas, and server-side logic for production systems.",
    tags: ["FastAPI", "Node.js", "Supabase", "PostgreSQL"],
  },
  {
    icon: "💳",
    title: "Payments & Integrations",
    desc: "Nigerian and African payment infrastructure in seamless automated flows.",
    tags: ["Paystack", "Reloadly", "Webhooks"],
  },
  {
    icon: "💬",
    title: "Bots & Messaging",
    desc: "Conversational bots for Telegram and WhatsApp for orders, payments, and leads.",
    tags: ["Telegram", "WhatsApp", "python-telegram-bot"],
  },
  {
    icon: "🌐",
    title: "Frontend & Deployment",
    desc: "Full-stack delivery from UI to cloud — shipping complete products end to end.",
    tags: ["Next.js", "React", "Vercel", "Railway"],
  },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "6rem 0" }}>
      <div className="max-w-6xl mx-auto px-10">
        <div className="flex items-center gap-3 mb-2">
          <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: "0.7rem", letterSpacing: "0.12em", color: "var(--gold)", textTransform: "uppercase" }}>
            Expertise
          </span>
          <span style={{ width: 40, height: 1, background: "var(--gold)", display: "inline-block" }} />
        </div>
        <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem,3.5vw,2.75rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--ink)", marginBottom: "1rem" }}>
          What I build with
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--ink3)", lineHeight: 1.8, maxWidth: 560, marginBottom: "3.5rem" }}>
          Tools I use in production — not just tutorials. From no-code automation to full-stack AI systems.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            border: "1px solid var(--rule)",
            borderRadius: 8,
            overflow: "hidden",
            background: "var(--rule)",
          }}
        >
          {skills.map((s) => (
            <Link
              key={s.title}
              href="https://github.com/nduprincekc"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--paper)",
                padding: "1.75rem",
                textDecoration: "none",
                color: "inherit",
                display: "block",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#fff")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--paper)")}
            >
              <div
                style={{
                  width: 40, height: 40,
                  background: "var(--paper2)",
                  borderRadius: 8,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "1rem",
                  fontSize: 18,
                }}
              >
                {s.icon}
              </div>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--ink)", marginBottom: "0.4rem", letterSpacing: "-0.01em" }}>
                {s.title}
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--ink3)", lineHeight: 1.6, marginBottom: "1rem" }}>
                {s.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      fontSize: "0.65rem",
                      padding: "3px 9px",
                      borderRadius: 3,
                      background: "var(--paper2)",
                      color: "var(--ink2)",
                      border: "1px solid var(--rule)",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
