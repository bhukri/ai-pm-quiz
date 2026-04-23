export default function Welcome({ onStart }) {
  return (
    <div className="welcome">
      <div className="welcome-badge">✨ 2 minutes · 10 questions</div>
      <h1 className="welcome-title">
        What Kind of<br />AI PM Are You?
      </h1>
      <p className="welcome-subtitle">
        Discover your AI product management style — and the strengths
        (and blind spots) that come with it.
      </p>
      <div className="personality-grid">
        {[
          { emoji: "🔬", name: "Validator", color: "#2563EB" },
          { emoji: "🚀", name: "Shipper", color: "#16A34A" },
          { emoji: "🧠", name: "Strategist", color: "#7C3AED" },
          { emoji: "🛡️", name: "Guardian", color: "#EA580C" },
          { emoji: "⚡", name: "Accelerator", color: "#D97706" },
        ].map((p) => (
          <div key={p.id} className="personality-chip" style={{ borderColor: p.color, color: p.color }}>
            <span>{p.emoji}</span>
            <span>{p.name}</span>
          </div>
        ))}
      </div>
      <button className="btn-primary" onClick={onStart}>
        Find My Type →
      </button>
    </div>
  );
}
