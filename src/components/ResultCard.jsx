import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { personalities } from "../data/quizData";

const QUIZ_URL = typeof window !== "undefined" ? window.location.origin : "https://ai-pm-quiz.vercel.app";

export default function ResultCard({ scores, onRetake }) {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [topType] = sorted[0];
  const personality = personalities[topType];
  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(true);
      fireConfetti(personality.color);
    }, 100);
    return () => clearTimeout(t);
  }, []);

  function fireConfetti(color) {
    const end = Date.now() + 2200;
    const colors = [color, "#ffffff", color + "99"];
    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  function handleShare() {
    const text = `I'm ${personality.name} ${personality.emoji} — ${personality.description} What kind of AI PM are you? Take the quiz: ${QUIZ_URL}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  return (
    <div className={`result-wrap ${visible ? "result-visible" : "result-hidden"}`}>
      {/* Hero banner */}
      <div className="result-hero" style={{ background: personality.gradient }}>
        <div className="result-emoji">{personality.emoji}</div>
        <div className="result-you">You are</div>
        <h1 className="result-name">{personality.name}</h1>
        <p className="result-desc">{personality.description}</p>
      </div>

      <div className="result-body">
        {/* Strength / Blindspot */}
        <div className="result-cards">
          <div className="result-card" style={{ borderTopColor: personality.color }}>
            <div className="result-card-label">💪 Strength</div>
            <div className="result-card-value">{personality.strength}</div>
          </div>
          <div className="result-card" style={{ borderTopColor: personality.color }}>
            <div className="result-card-label">🫣 Blind Spot</div>
            <div className="result-card-value">{personality.blindspot}</div>
          </div>
        </div>

        {/* Famous for */}
        <div className="result-famous" style={{ background: personality.colorLight, borderLeftColor: personality.color }}>
          <span className="result-famous-label">Famous for:</span>
          <em className="result-famous-quote">{personality.famousFor}</em>
        </div>

        {/* Score breakdown */}
        <div className="score-section">
          <div className="score-title">Your Score Breakdown</div>
          {sorted.map(([type, score]) => {
            const p = personalities[type];
            const pct = total > 0 ? Math.round((score / total) * 100) : 0;
            return (
              <div key={type} className={`score-row ${type === topType ? "score-row-top" : ""}`}>
                <div className="score-name">
                  <span>{p.emoji}</span>
                  <span>{p.name}</span>
                </div>
                <div className="score-bar-wrap">
                  <div
                    className="score-bar-fill"
                    style={{ width: `${pct}%`, background: p.color }}
                  />
                </div>
                <div className="score-pts" style={{ color: p.color }}>{score}</div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="result-actions">
          <button
            className="btn-primary"
            style={{ background: personality.gradient }}
            onClick={handleShare}
          >
            {copied ? "✓ Copied to Clipboard!" : "Share Your Result"}
          </button>
          <button className="btn-secondary" onClick={onRetake}>
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
