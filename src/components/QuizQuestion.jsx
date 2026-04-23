import { useState, useEffect } from "react";
import ProgressBar from "./ProgressBar";

export default function QuizQuestion({ question, questionIndex, total, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [entering, setEntering] = useState(true);

  useEffect(() => {
    setEntering(true);
    setSelected(null);
    const t = setTimeout(() => setEntering(false), 50);
    return () => clearTimeout(t);
  }, [question.id]);

  function handleSelect(option) {
    if (selected || animating) return;
    setSelected(option.letter);
    setAnimating(true);
    setTimeout(() => {
      onAnswer(option.type);
      setAnimating(false);
    }, 420);
  }

  return (
    <div className={`question-wrap ${entering ? "question-enter" : "question-visible"}`}>
      <ProgressBar current={questionIndex + 1} total={total} />
      <div className="question-number">Question {questionIndex + 1}</div>
      <h2 className="question-text">{question.text}</h2>
      <div className="options-list">
        {question.options.map((opt) => (
          <button
            key={opt.letter}
            className={`option-btn ${selected === opt.letter ? "option-selected" : ""} ${selected && selected !== opt.letter ? "option-dimmed" : ""}`}
            onClick={() => handleSelect(opt)}
          >
            <span className="option-letter">{opt.letter}</span>
            <span className="option-text">{opt.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
