"use client";
import Link from "next/link";

const projects = [
  {
    num: "01 · Automation",
    title: "Gym Membership Subscription Manager",
    desc: "Fully automated subscription lifecycle — Paystack triggers Airtable updates, Gmail confirmations, and Telegram admin alerts. Zero manual steps.",
    tags: ["n8n", "Paystack", "Airtable", "Gmail", "Telegram"],
    href: "https://github.com/nduprincekc",
  },
  {
    num: "02 · Bot",
    title: "Sweet Cakes NG — Telegram Ordering Bot",
    desc: "Cake ordering bot with product browsing, Cloudinary image delivery, Paystack payment, and automatic Google Sheets order logging — inside Telegram.",
    tags: ["Python", "Telegram Bot", "Cloudinary", "Paystack"],
    href: "https://github.com/nduprincekc",
  },
  {
    num: "03 · Bot",
    title: "WhatsApp Airtime Purchase Bot",
    desc: "Buy airtime for any Nigerian network via WhatsApp. Wallet system with Reloadly airtime delivery and Paystack virtual accounts for funding.",
    tags: ["WhatsApp", "Reloadly", "Paystack", "Supabase"],
    href: "https://github.com/nduprincekc",
  },
  {
    num: "04 · Enterprise",
    title: "MTN Uganda Incident Management",
    desc: "Automated incident reporting at Tecnotree — ServiceNow to Microsoft Teams structured reporting workflow, running on schedule for telecom ops teams.",
    tags: ["n8n", "ServiceNow", "Microsoft Teams"],
    href: "https://github.com/nduprincekc",
  },
  {
    num: "05 · Automation",
    title: "Automated Job Scout System",
    desc: "RSS and scraping pipeline that monitors listings, filters by criteria, and delivers curated opportunities to public subscribers via Google Sheets.",
    tags: ["n8n", "Firecrawl", "RSS", "Google Sheets"],
    href: "https://github.com/nduprincekc",
  },
  {
    num: "06 · Product",
    title: "InvoiceNaija",
    desc: "Invoice generation and payment platform for Nigerian freelancers and SMBs — Paystack payment links, PDF exports, client management. Built end-to-end.",
    tags: ["Next.js", "Supabase", "Paystack", "Railway"],
    href: "https://github.com/nduprincekc",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ background: "var(--paper2)", padding: "6rem 0" }}>
      <div className="max-w-6xl mx-auto px-10">
        <div className="flex items-center gap-3 mb-2">
          <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: "0.7rem", letterSpacing: "0.12em", color: "var(--gold)", textTransform: "uppercase" }}>
            Selected work
          </span>
          <span style={{ width: 40, height: 1, background: "var(--gold)", display: "inline-block" }} />
        </div>
        <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem,3.5vw,2.75rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--ink)", marginBottom: "1rem" }}>
          Things I&apos;ve shipped
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--ink3)", lineHeight: 1.8, maxWidth: 560, marginBottom: "3.5rem" }}>
          Real projects built for real problems — mostly in the African market, always with automation at the core.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 1,
            background: "var(--rule)",
            border: "1px solid var(--rule)",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {projects.map((p) => (
            <Link
              key={p.num}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--paper2)",
                padding: "2rem",
                textDecoration: "none",
                color: "inherit",
                display: "block",
                position: "relative",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#fff")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--paper2)")}
            >
              <div style={{ fontFamily: "var(--font-jetbrains)", fontSize: "0.68rem", color: "var(--ink3)", letterSpacing: "0.08em", marginBottom: "1rem" }}>
                {p.num}
              </div>
              <span style={{ position: "absolute", top: "2rem", right: "2rem", fontSize: "1rem", color: "var(--ink3)" }}>↗</span>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--ink)", marginBottom: "0.5rem", letterSpacing: "-0.01em", lineHeight: 1.3 }}>
                {p.title}
              </h3>
              <p style={{ fontSize: "0.83rem", color: "var(--ink3)", lineHeight: 1.65, marginBottom: "1.25rem" }}>
                {p.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      fontSize: "0.65rem",
                      padding: "3px 9px",
                      borderRadius: 3,
                      background: "var(--paper3)",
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
