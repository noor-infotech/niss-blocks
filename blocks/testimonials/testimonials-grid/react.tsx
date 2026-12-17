const testimonials = [
  { quote: "This saved our team hours every week. The blocks drop straight into our pages and just work — clean code, no surprises.", name: "Sarah K.", role: "Product Manager, Acme" },
  { quote: "We rebuilt our landing page in an afternoon. Everything looks consistent, and customising the colours took minutes.", name: "James L.", role: "Founder, Startup Co" },
  { quote: "Finally, blocks that don't fight our design system. The React versions matched the HTML exactly, which almost never happens.", name: "Priya M.", role: "Marketing Lead, Example Ltd" },
];

export default function TestimonialsGrid() {
  return (
    <section style={{ background: "#fff", padding: "80px 20px", fontFamily: "-apple-system, sans-serif" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }}>
          <span style={{ background: "#eff6ff", color: "#2563eb", padding: "4px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
            Testimonials
          </span>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: "#0f172a", margin: "18px 0 12px", letterSpacing: -0.5 }}>
            What our customers say
          </h2>
          <p style={{ fontSize: 17, color: "#64748b", lineHeight: 1.7, margin: 0 }}>
            Real feedback from teams building with our blocks every day.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {testimonials.map((t) => (
            <figure key={t.name} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 16, padding: 28, margin: 0, boxShadow: "0 1px 3px rgba(15,23,42,.05)" }}>
              <div style={{ color: "#f59e0b", fontSize: 16, letterSpacing: 2, marginBottom: 16 }}>★★★★★</div>
              <blockquote style={{ fontSize: 16, color: "#334155", lineHeight: 1.7, margin: "0 0 24px" }}>
                “{t.quote}”
              </blockquote>
              <figcaption style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 44, height: 44, borderRadius: "50%", background: "#eff6ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>
                  {t.name.replace(".", "").split(" ").map((p) => p[0]).join("")}
                </span>
                <span>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 700, color: "#0f172a" }}>{t.name}</span>
                  <span style={{ display: "block", fontSize: 14, color: "#64748b" }}>{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
