const faqs = [
  { q: "How does the free plan work?", a: "The free plan includes the core blocks and one project, with no time limit and no credit card required. You only pay when you need more projects, the full library or priority support." },
  { q: "Can I use the blocks in commercial projects?", a: "Yes. Blocks are MIT licensed, so you can use them in personal and commercial projects, modify them freely, and ship them in client work without attribution." },
  { q: "Do I need a build step or framework?", a: "No. The HTML version is plain markup with inline styles \u2014 paste it into any page. React versions are provided for projects that already use React." },
  { q: "Can I change the colours and fonts?", a: "Every block uses a small palette (navy #0f172a, blue #3b82f6, slate text) and the system font stack, so rebranding is a quick find-and-replace of a few hex values." },
  { q: "What if I need help or a custom block?", a: "Check the documentation first \u2014 most questions are answered there. For custom work, reach out through the contact page and we will get back to you." },
];

export default function FaqAccordion() {
  return (
    <section style={{ background: "#f8fafc", padding: "80px 20px", fontFamily: "-apple-system, sans-serif" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div style={{ textAlign: "center", margin: "0 auto 44px" }}>
          <span style={{ background: "#eff6ff", color: "#2563eb", padding: "4px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
            FAQ
          </span>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: "#0f172a", margin: "18px 0 12px", letterSpacing: -0.5 }}>
            Frequently asked questions
          </h2>
          <p style={{ fontSize: 17, color: "#64748b", lineHeight: 1.7, margin: 0 }}>
            Everything you need to know before getting started.
          </p>
        </div>
        <div style={{ display: "grid", gap: 14 }}>
          {faqs.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: "0 24px", boxShadow: "0 1px 3px rgba(15,23,42,.04)" }}
            >
              <summary
                style={{
                  listStyle: "none", cursor: "pointer", display: "flex", justifyContent: "space-between",
                  alignItems: "center", gap: 16, padding: "20px 0", fontSize: 16, fontWeight: 600, color: "#0f172a",
                }}
              >
                <span>{f.q}</span>
                <span style={{ color: "#3b82f6", fontSize: 22, fontWeight: 400, lineHeight: 1 }}>+</span>
              </summary>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.7, margin: 0, padding: "0 0 22px" }}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
