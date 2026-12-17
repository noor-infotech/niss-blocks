import { useState } from "react";

// Card Shuffle Animation — original contribution by @Faizee-Asad (PR #2)
const TINTS = ["#dbeafe", "#e0e7ff", "#cffafe", "#d1fae5", "#fef3c7", "#fce7f3", "#ede9fe", "#ffedd5", "#e2e8f0"];
const SPREAD = [
  { right: "81%", bottom: "50%" }, { right: "60.75%", bottom: "50%" }, { right: "40.5%", bottom: "50%" },
  { right: "20.25%", bottom: "50%" }, { right: 0, bottom: "50%" }, { right: "81%", bottom: 0 },
  { right: "60.75%", bottom: 0 }, { right: "40.5%", bottom: 0 }, { right: "20.25%", bottom: 0 },
];

export default function CardShuffle() {
  const [spread, setSpread] = useState(false);
  return (
    <section style={{ background: "#0f172a", padding: "80px 20px", fontFamily: "-apple-system, sans-serif" }}>
      <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 20px" }}>
        <span style={{ background: "#1e3a8a", color: "#93c5fd", padding: "4px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600 }}>Animation</span>
        <h2 style={{ fontSize: 36, fontWeight: 800, color: "#fff", margin: "18px 0 12px", letterSpacing: -0.5 }}>Card Shuffle Animation</h2>
        <p style={{ fontSize: 17, color: "#94a3b8", lineHeight: 1.7, margin: 0 }}>Nine cards stack and spread with a springy stagger. Press a button to play.</p>
      </div>
      <ul style={{ position: "relative", maxWidth: 1170, height: 652, margin: "0 auto", listStyle: "none", padding: 0 }}>
        {TINTS.map((tint, i) => (
          <li key={i} style={{
            position: "absolute", width: "19%", aspectRatio: "222/311", borderRadius: 12, background: tint,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 800, color: "#334155",
            right: spread ? SPREAD[i].right : 0, bottom: spread ? SPREAD[i].bottom : 0,
            transition: "all 1s cubic-bezier(0.68,-0.55,.265,1.55)", transitionDelay: `${i * 150}ms`,
          }}>{i + 1}</li>
        ))}
      </ul>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28 }}>
        <button onClick={() => setSpread(false)} style={{ background: "#3b82f6", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Stack</button>
        <button onClick={() => setSpread(true)} style={{ background: "transparent", color: "#94a3b8", border: "1px solid #334155", padding: "12px 28px", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Spread</button>
      </div>
    </section>
  );
}
