const columns = [
  { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { title: "Resources", links: ["Documentation", "Community", "Support", "Status"] },
];

const socials = ["X", "GitHub", "LinkedIn", "YouTube"];

export default function SimpleFooter() {
  return (
    <footer style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0", padding: "64px 20px 32px", fontFamily: "-apple-system, sans-serif" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
          <div>
            <p style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", margin: "0 0 12px", letterSpacing: -0.3 }}>YourBrand</p>
            <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.65, margin: "0 0 20px", maxWidth: 280 }}>
              Modern website blocks with HTML, React and AI prompts. Build beautiful pages faster.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {socials.map((s) => (
                <a key={s} href="#" aria-label={s} style={{ width: 38, height: 38, borderRadius: "50%", background: "#fff", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", fontSize: 11, fontWeight: 700, textDecoration: "none" }}>
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", margin: "0 0 16px" }}>{col.title}</h4>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" style={{ color: "#64748b", textDecoration: "none", fontSize: 15 }}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: "#94a3b8", fontSize: 14, margin: 0 }}>© 2026 YourBrand. All rights reserved.</p>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#" style={{ color: "#94a3b8", textDecoration: "none", fontSize: 14 }}>Privacy Policy</a>
            <a href="#" style={{ color: "#94a3b8", textDecoration: "none", fontSize: 14 }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
