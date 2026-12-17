import { useRef, useState } from "react";

// Glass Card Shuffle — original contribution by @Faizee-Asad (PR #2).
// Names/quotes are fictional placeholders — replace with your own.
const CARDS = [
  { quote: "The design quality exceeded our expectations.", name: "Sarah Johnson", left: "8%", top: "15%", rotate: -8 },
  { quote: "Working with this team was an amazing experience.", name: "Michael Lee", left: "55%", top: "10%", rotate: 6 },
  { quote: "The final result feels premium and timeless.", name: "Emily Davis", left: "30%", top: "45%", rotate: -5 },
  { quote: "Every detail was carefully crafted.", name: "James Wilson", left: "65%", top: "50%", rotate: 10 },
  { quote: "A perfect blend of creativity and execution.", name: "Olivia Brown", left: "15%", top: "60%", rotate: -12 },
];

export default function GlassCardShuffle() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<( { left: string; top: string } | null )[]>(CARDS.map(() => null));
  const [zTop, setZTop] = useState(1);
  const [zIndex, setZIndex] = useState<number[]>(CARDS.map(() => 1));

  function onPointerDown(i: number, e: React.PointerEvent<HTMLDivElement>) {
    const stage = stageRef.current; if (!stage) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const srect = stage.getBoundingClientRect();
    const offsetX = e.clientX - rect.left, offsetY = e.clientY - rect.top;
    const z = zTop + 1; setZTop(z);
    setZIndex((prev) => prev.map((v, j) => (j === i ? z : v)));
    function move(ev: PointerEvent) {
      setPositions((prev) => prev.map((p, j) => j === i
        ? { left: `${ev.clientX - srect.left - offsetX}px`, top: `${ev.clientY - srect.top - offsetY}px` } : p));
    }
    function up() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  return (
    <section style={{ background: "#f5f5f5", padding: "80px 20px", fontFamily: "-apple-system, sans-serif", overflow: "hidden" }}>
      <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 12px" }}>
        <span style={{ background: "#eff6ff", color: "#2563eb", padding: "4px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600 }}>Animation</span>
        <h2 style={{ fontSize: 36, fontWeight: 800, color: "#0f172a", margin: "18px 0 12px", letterSpacing: -0.5 }}>Glass Card Shuffle</h2>
        <p style={{ fontSize: 17, color: "#64748b", lineHeight: 1.7, margin: 0 }}>Draggable testimonial cards, scattered like notes on a desk. Grab one and move it.</p>
      </div>
      <div ref={stageRef} style={{ position: "relative", maxWidth: 1170, height: 640, margin: "0 auto" }}>
        {CARDS.map((card, i) => (
          <div key={card.name} onPointerDown={(e) => onPointerDown(i, e)} style={{
            position: "absolute", width: 320, maxWidth: "80vw", padding: 24, background: "#fff", borderRadius: 24,
            cursor: "grab", userSelect: "none", touchAction: "none", boxShadow: "0 10px 30px rgba(0,0,0,.08)",
            left: positions[i]?.left ?? card.left, top: positions[i]?.top ?? card.top,
            transform: `rotate(${card.rotate}deg)`, zIndex: zIndex[i],
          }}>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: "#222", margin: "0 0 16px" }}>&ldquo;{card.quote}&rdquo;</p>
            <h4 style={{ fontSize: 14, color: "#666", fontWeight: 600, margin: 0 }}>{card.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
