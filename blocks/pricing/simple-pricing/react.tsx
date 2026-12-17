const tiers = [
  {
    name: "Starter", price: 9, popular: false,
    desc: "For side projects and small sites getting started.",
    features: ["1 project", "Core blocks library", "Community support", "Basic analytics"],
  },
  {
    name: "Pro", price: 29, popular: true,
    desc: "For growing teams that ship pages every week.",
    features: ["Unlimited projects", "Full blocks library", "Priority support", "Advanced analytics", "Team collaboration"],
  },
  {
    name: "Enterprise", price: 79, popular: false,
    desc: "For companies that need control and compliance.",
    features: ["Everything in Pro", "SSO and audit logs", "Dedicated support", "Custom contracts", "99.9% uptime SLA"],
  },
];

export default function SimplePricing() {
  return (
    <section style={{ background: "#fff", padding: "80px 20px", fontFamily: "-apple-system, sans-serif" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 56px" }}>
          <span style={{ background: "#eff6ff", color: "#2563eb", padding: "4px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
            Pricing
          </span>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: "#0f172a", margin: "18px 0 12px", letterSpacing: -0.5 }}>
            Simple, honest pricing
          </h2>
          <p style={{ fontSize: 17, color: "#64748b", lineHeight: 1.7, margin: 0 }}>
            Start free, upgrade when you grow. No hidden fees, cancel anytime.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, alignItems: "start" }}>
          {tiers.map((t) => (
            <div
              key={t.name}
              style={{
                background: t.popular ? "#0f172a" : "#fff",
                color: t.popular ? "#fff" : "#0f172a",
                border: t.popular ? "1px solid #0f172a" : "1px solid #e2e8f0",
                borderRadius: 20, padding: "36px 32px", position: "relative",
                boxShadow: t.popular ? "0 20px 40px rgba(15,23,42,.25)" : "0 1px 3px rgba(15,23,42,.05)",
              }}
            >
              {t.popular && (
                <span style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "#3b82f6", color: "#fff", padding: "5px 16px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: 0.4 }}>
                  MOST POPULAR
                </span>
              )}
              <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 8px" }}>{t.name}</h3>
              <p style={{ fontSize: 14, color: t.popular ? "#94a3b8" : "#64748b", lineHeight: 1.6, margin: "0 0 24px" }}>{t.desc}</p>
              <p style={{ margin: "0 0 28px" }}>
                <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>${t.price}</span>{" "}
                <span style={{ color: t.popular ? "#94a3b8" : "#64748b", fontSize: 15 }}>/ month</span>
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px", display: "grid", gap: 12 }}>
                {t.features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 15, lineHeight: 1.55 }}>
                    <span style={{ color: "#3b82f6", fontWeight: 700 }}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                style={{
                  display: "block", textAlign: "center", padding: "14px 28px", borderRadius: 10,
                  textDecoration: "none", fontWeight: 700, fontSize: 15,
                  background: t.popular ? "#3b82f6" : "#eff6ff",
                  color: t.popular ? "#fff" : "#2563eb",
                }}
              >
                Get started
              </a>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 14, margin: "36px 0 0" }}>
          Prices in USD, billed monthly. Switch to annual billing and save 20%.
        </p>
      </div>
    </section>
  );
}
