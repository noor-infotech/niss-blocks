const features = [
  { title: "Fast by default", text: "Pages load in milliseconds with clean, lightweight markup and no build step required." },
  { title: "Secure by design", text: "Sensible defaults, escaped output and no tracking scripts baked into your pages." },
  { title: "Analytics built in", text: "See what visitors actually do with simple, privacy-friendly usage reports." },
  { title: "Team collaboration", text: "Invite your whole team, assign roles and keep everyone working from one place." },
  { title: "Easy integrations", text: "Connect the tools you already use with a clean API and ready-made plugins." },
  { title: "Friendly support", text: "Real humans, clear documentation and answers in hours, not days." },
];

export default function FeaturesGrid() {
  return (
    <section style={{ background: "#f8fafc", padding: "80px 20px", fontFamily: "-apple-system, sans-serif" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }}>
          <span style={{ background: "#eff6ff", color: "#2563eb", padding: "4px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
            Features
          </span>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: "#0f172a", margin: "18px 0 12px", letterSpacing: -0.5 }}>
            Everything you need to ship
          </h2>
          <p style={{ fontSize: 17, color: "#64748b", lineHeight: 1.7, margin: 0 }}>
            A complete toolkit for building modern product pages — without the bloat, lock-in or surprise bills.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {features.map((f) => (
            <div key={f.title} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 28, boxShadow: "0 1px 3px rgba(15,23,42,.05)" }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, color: "#3b82f6", fontSize: 22 }}>
                ✦
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: "0 0 8px" }}>{f.title}</h3>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.65, margin: 0 }}>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
