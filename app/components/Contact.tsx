"use client";
import { useState, FormEvent } from "react";

const contactLinks = [
  {
    href: "https://www.linkedin.com/in/kcemma/",
    label: "linkedin.com/in/kcemma",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    href: "https://github.com/nduprincekc",
    label: "github.com/nduprincekc",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    href: "https://x.com/nduagubakc",
    label: "@nduagubakc on X",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.632L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: "tel:+2348120026492",
    label: "+234 812 002 6492",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "Lagos, Nigeria · Remote worldwide",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    noHover: true,
  },
];

const inputStyle = {
  width: "100%",
  border: "1px solid var(--rule)",
  borderRadius: 5,
  padding: "11px 14px",
  fontFamily: "var(--font-instrument), sans-serif",
  fontSize: "0.88rem",
  color: "var(--ink)",
  background: "var(--paper)",
  outline: "none",
};

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORMSPREE_ID", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) setStatus("done");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" style={{ background: "var(--paper2)", padding: "6rem 0" }}>
      <div className="max-w-6xl mx-auto px-10">
        <div className="flex items-center gap-3 mb-2">
          <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: "0.7rem", letterSpacing: "0.12em", color: "var(--gold)", textTransform: "uppercase" }}>
            Contact
          </span>
          <span style={{ width: 40, height: 1, background: "var(--gold)", display: "inline-block" }} />
        </div>
        <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem,3.5vw,2.75rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--ink)", marginBottom: "1rem" }}>
          Let&apos;s work together
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--ink3)", lineHeight: 1.8, maxWidth: 560, marginBottom: "3.5rem" }}>
          Open to freelance automation projects, trainer roles, and full-time opportunities in AI engineering.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "5rem", alignItems: "start" }}>
          {/* Links */}
          <div>
            <p style={{ fontSize: "1rem", color: "var(--ink2)", lineHeight: 1.85, marginBottom: "2rem" }}>
              Based in Lagos, Nigeria. Available for remote work globally and on-ground engagements across Nigeria and Africa.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {contactLinks.map((cl) => (
                <a
                  key={cl.label}
                  href={cl.href}
                  target={cl.href.startsWith("http") ? "_blank" : undefined}
                  rel={cl.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "14px 16px",
                    border: "1px solid var(--rule)",
                    borderRadius: 6,
                    background: "var(--paper)",
                    textDecoration: "none",
                    color: "var(--ink2)",
                    fontSize: "0.83rem",
                    transition: "all 0.2s",
                    cursor: cl.noHover ? "default" : "pointer",
                    fontFamily: "var(--font-jetbrains)",
                    letterSpacing: "0.02em",
                  }}
                  onMouseEnter={(e) => {
                    if (!cl.noHover) {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
                      (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--rule)";
                    (e.currentTarget as HTMLElement).style.color = "var(--ink2)";
                  }}
                >
                  <span style={{ opacity: 0.6, flexShrink: 0 }}>{cl.icon}</span>
                  {cl.label}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ background: "#fff", border: "1px solid var(--rule)", borderRadius: 12, padding: "2rem" }}>
            {status === "done" ? (
              <div style={{ textAlign: "center", padding: "2.5rem 1rem" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>✓</div>
                <p style={{ fontSize: "0.88rem", color: "var(--ink3)", fontFamily: "var(--font-jetbrains)" }}>
                  Message received.<br />I&apos;ll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.1rem" }}>
                  <div>
                    <label style={{ display: "block", fontFamily: "var(--font-jetbrains)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink3)", marginBottom: 7 }}>First name</label>
                    <input name="first_name" type="text" placeholder="Ada" required style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: "var(--font-jetbrains)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink3)", marginBottom: 7 }}>Last name</label>
                    <input name="last_name" type="text" placeholder="Okonkwo" style={inputStyle} />
                  </div>
                </div>

                {[
                  { name: "email", label: "Email address", type: "email", placeholder: "ada@company.com" },
                ].map((f) => (
                  <div key={f.name} style={{ marginBottom: "1.1rem" }}>
                    <label style={{ display: "block", fontFamily: "var(--font-jetbrains)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink3)", marginBottom: 7 }}>{f.label}</label>
                    <input name={f.name} type={f.type} placeholder={f.placeholder} required style={inputStyle} />
                  </div>
                ))}

                <div style={{ marginBottom: "1.1rem" }}>
                  <label style={{ display: "block", fontFamily: "var(--font-jetbrains)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink3)", marginBottom: 7 }}>What are you looking for?</label>
                  <select name="enquiry_type" style={{ ...inputStyle, cursor: "pointer", appearance: "none" }}>
                    <option>Automation project</option>
                    <option>Training / workshop</option>
                    <option>Full-time role</option>
                    <option>Just saying hi</option>
                  </select>
                </div>

                <div style={{ marginBottom: "1.25rem" }}>
                  <label style={{ display: "block", fontFamily: "var(--font-jetbrains)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink3)", marginBottom: 7 }}>Message</label>
                  <textarea name="message" rows={4} placeholder="Tell me what you're building..." required style={{ ...inputStyle, resize: "vertical" }} />
                </div>

                <input type="hidden" name="_subject" value="New portfolio enquiry" />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  style={{
                    width: "100%",
                    background: status === "sending" ? "var(--ink3)" : "var(--ink)",
                    color: "var(--paper)",
                    padding: "14px",
                    borderRadius: 4,
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    border: "none",
                    cursor: status === "sending" ? "not-allowed" : "pointer",
                    fontFamily: "var(--font-jetbrains)",
                    transition: "background 0.2s",
                  }}
                >
                  {status === "sending" ? "Sending..." : status === "error" ? "Error — try again" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
