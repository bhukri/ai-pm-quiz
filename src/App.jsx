import { useState } from "react";
import Welcome from "./components/Welcome";
import QuizQuestion from "./components/QuizQuestion";
import ResultCard from "./components/ResultCard";
import { questions } from "./data/quizData";

const INITIAL_SCORES = {
  validator: 0,
  shipper: 0,
  strategist: 0,
  guardian: 0,
  accelerator: 0,
};

export default function App() {
  const [phase, setPhase] = useState("welcome");
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState({ ...INITIAL_SCORES });

  function handleStart() {
    setPhase("quiz");
  }

  function handleAnswer(type) {
    const next = { ...scores, [type]: scores[type] + 1 };
    setScores(next);
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setPhase("result");
    }
  }

  function handleRetake() {
    setScores({ ...INITIAL_SCORES });
    setCurrentQ(0);
    setPhase("welcome");
  }

  return (
    <div className="app">
      <div className="container">
        {phase === "welcome" && <Welcome onStart={handleStart} />}
        {phase === "quiz" && (
          <QuizQuestion
            question={questions[currentQ]}
            questionIndex={currentQ}
            total={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {phase === "result" && (
          <ResultCard scores={scores} onRetake={handleRetake} />
        )}
      </div>
    </div>
  );
}
