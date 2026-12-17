export default function LightAnimatedHero() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#FFFBF5",
        padding: "80px 20px",
        textAlign: "center",
        fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
      }}
    >
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "linear-gradient(135deg, #C4B5FD, #A78BFA)", filter: "blur(80px)", opacity: 0.5, top: "-15%", right: "-10%" }} />
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "linear-gradient(135deg, #FBCFE8, #F9A8D4)", filter: "blur(80px)", opacity: 0.5, bottom: "-20%", left: "-8%" }} />
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "linear-gradient(135deg, #BAE6FD, #7DD3FC)", filter: "blur(80px)", opacity: 0.5, top: "40%", left: "50%", transform: "translate(-50%, -50%)" }} />

      <div style={{ position: "relative", maxWidth: 820, margin: "0 auto" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", border: "1px solid rgba(124,92,252,.15)", borderRadius: 999, padding: "8px 20px 8px 10px", fontSize: 13, fontWeight: 600, color: "#334155", boxShadow: "0 2px 20px rgba(124,92,252,.08)" }}>
          <span style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #7C5CFC, #38BDF8)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>✦</span>
          Trusted by 10,000+ businesses worldwide →
        </span>

        <h1 style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.12, color: "#1E1B4B", letterSpacing: -1.5, margin: "28px 0 20px" }}>
          We Help You Build
          <br />
          <span style={{ background: "linear-gradient(135deg, #7C5CFC, #FF6B6B, #38BDF8)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
            Stunning Digital
          </span>
          <br />
          Experiences
        </h1>

        <p style={{ fontSize: 18, lineHeight: 1.75, color: "#94A3B8", maxWidth: 580, margin: "0 auto 36px" }}>
          From concept to launch, we craft beautiful, high-performing websites
          and applications that drive growth, engage users, and deliver real results.
        </p>

        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
          <a href="#" style={{ background: "linear-gradient(135deg, #7C5CFC, #6D5AE6)", color: "#fff", padding: "15px 34px", borderRadius: 14, textDecoration: "none", fontWeight: 600, fontSize: 15, boxShadow: "0 4px 15px rgba(124,92,252,.3)" }}>
            Get Started Free →
          </a>
          <a href="#" style={{ background: "#fff", color: "#1E1B4B", border: "1.5px solid rgba(30,27,75,.1)", padding: "15px 34px", borderRadius: 14, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>
            ▶ Watch Demo
          </a>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", background: "#fff", borderRadius: 20, border: "1px solid rgba(124,92,252,.08)", boxShadow: "0 4px 30px rgba(0,0,0,.04)", overflow: "hidden" }}>
          {[
            ["500+", "Projects Delivered"],
            ["99%", "Client Satisfaction"],
            ["10k+", "Happy Customers"],
            ["3x", "Faster Results"],
          ].map(([num, label]) => (
            <div key={label} style={{ flex: 1, minWidth: 140, padding: "24px 20px" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#1E1B4B", marginBottom: 4 }}>{num}</div>
              <div style={{ fontSize: 13, color: "#94A3B8", fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
