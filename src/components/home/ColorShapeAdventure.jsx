
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { useEffect } from "react";
import { useRewards } from "../../context/RewardContext";

const challenges = [
  {
    type: "color",
    question: "Find the RED colour!",
    target: "Red",
    emoji: "🍎",
    options: [
      { name: "Red", color: "#FF6B6B" },
      { name: "Blue", color: "#6C9EFF" },
      { name: "Yellow", color: "#FFD166" },
      { name: "Green", color: "#72C98B" },
    ],
  },
  {
    type: "color",
    question: "Which one is BLUE?",
    target: "Blue",
    emoji: "🌊",
    options: [
      { name: "Orange", color: "#FFA45B" },
      { name: "Green", color: "#72C98B" },
      { name: "Blue", color: "#6C9EFF" },
      { name: "Purple", color: "#B18AE8" },
    ],
  },
  {
    type: "shape",
    question: "Find the CIRCLE!",
    target: "Circle",
    emoji: "⚽",
    options: [
      { name: "Square", shape: "square" },
      { name: "Circle", shape: "circle" },
      { name: "Triangle", shape: "triangle" },
      { name: "Rectangle", shape: "rectangle" },
    ],
  },
  {
    type: "shape",
    question: "Find the TRIANGLE!",
    target: "Triangle",
    emoji: "⛺",
    options: [
      { name: "Circle", shape: "circle" },
      { name: "Rectangle", shape: "rectangle" },
      { name: "Square", shape: "square" },
      { name: "Triangle", shape: "triangle" },
    ],
  },
  {
    type: "color",
    question: "Find the GREEN colour!",
    target: "Green",
    emoji: "🐸",
    options: [
      { name: "Purple", color: "#B18AE8" },
      { name: "Yellow", color: "#FFD166" },
      { name: "Green", color: "#72C98B" },
      { name: "Red", color: "#FF6B6B" },
    ],
  },
  {
    type: "shape",
    question: "Find the SQUARE!",
    target: "Square",
    emoji: "🪟",
    options: [
      { name: "Triangle", shape: "triangle" },
      { name: "Circle", shape: "circle" },
      { name: "Square", shape: "square" },
      { name: "Rectangle", shape: "rectangle" },
    ],
  },
];

export default function ColorShapeAdventure() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const challenge = challenges[current];




  const speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const chooseOption = (option) => {
    if (selected || completed) return;

    setSelected(option.name);

    if (option.name === challenge.target) {
      setScore((previous) => previous + 1);
      speak(`Wonderful! ${option.name} is correct!`);
    } else {
      speak("Good try! Let's try the next one!");
    }
  };

  const nextChallenge = () => {
    if (current === challenges.length - 1) {
      setCompleted(true);
    } else {
      setCurrent((previous) => previous + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setCompleted(false);
  };

  const getFeedback = () => {
    if (selected === challenge.target) return "Amazing! You got it! 🎉";
    return `Good try! The answer is ${challenge.target}! 💛`;
  };

  const { completeGame } = useRewards();

useEffect(() => {
  if (completed) {
    completeGame("color-shapes", 3);
  }
}, [completed, completeGame]);

  return (
    <section className="color-shape-section" id="colors-shapes">
      <div className="color-shape-container">
        <motion.div
          className="color-shape-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="adventure-label">🎨 CREATIVE CORNER</span>
          <h2>
            Colours & <span>Shapes!</span>
          </h2>
          <p>Let's explore the colourful world around us!</p>
        </motion.div>

        <div className="color-shape-game">
          <div className="game-topbar">
            <span>Challenge {current + 1} / {challenges.length}</span>
            <span>⭐ Score: {score}</span>
          </div>

          <div className="game-progress">
            <motion.div
              animate={{
                width: `${((current + 1) / challenges.length) * 100}%`,
              }}
            />
          </div>

          <AnimatePresence mode="wait">
            {completed ? (
              <motion.div
                className="game-completed"
                key="completed"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="completion-stars">🌟 🎉 🌟</div>
                <h3>Creative Champion!</h3>
                <p>You completed the Colours & Shapes Adventure!</p>
                <h2>{score} / {challenges.length}</h2>
                <button onClick={restart}>Play Again ↻</button>
              </motion.div>
            ) : (
              <motion.div
                className="challenge-content"
                key={current}
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -35 }}
              >
                <div className="challenge-emoji">{challenge.emoji}</div>

                <h3>{challenge.question}</h3>
                <p>Tap the correct answer below!</p>

                <div className="color-shape-options">
                  {challenge.options.map((option) => (
                    <motion.button
                      key={option.name}
                      className={`color-shape-option ${
                        selected === option.name
                          ? option.name === challenge.target
                            ? "correct"
                            : "wrong"
                          : ""
                      }`}
                      whileHover={!selected ? { y: -7, scale: 1.04 } : {}}
                      whileTap={!selected ? { scale: 0.95 } : {}}
                      onClick={() => chooseOption(option)}
                      disabled={!!selected}
                    >
                      {challenge.type === "color" ? (
                        <span
                          className="color-circle"
                          style={{ backgroundColor: option.color }}
                        />
                      ) : (
                        <span
                          className={`shape-icon ${option.shape}`}
                        />
                      )}

                      <span>{option.name}</span>

                      {selected === option.name && (
                        <span className="option-result">
                          {option.name === challenge.target ? "✓" : "✕"}
                        </span>
                      )}
                    </motion.button>
                  ))}
                </div>

                {selected && (
                  <motion.div
                    className="challenge-feedback"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p>{getFeedback()}</p>
                    <button onClick={nextChallenge}>
                      {current === challenges.length - 1
                        ? "See My Result"
                        : "Next Challenge →"}
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          className="creative-decoration"
          animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🦊
          <span>You're doing great, little artist!</span>
        </motion.div>
      </div>
    </section>
  );
}
