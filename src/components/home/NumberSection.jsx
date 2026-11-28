import { motion } from "framer-motion";
import { useState } from "react";

const numbers = [
  { number: 1, word: "One", emoji: "🍎", color: "#FF9999" },
  { number: 2, word: "Two", emoji: "🦋", color: "#A9B8FF" },
  { number: 3, word: "Three", emoji: "🐥", color: "#FFD078" },
  { number: 4, word: "Four", emoji: "🍓", color: "#91D9B5" },
  { number: 5, word: "Five", emoji: "⭐", color: "#C9A4F5" },
  { number: 6, word: "Six", emoji: "🐠", color: "#8ED9E9" },
  { number: 7, word: "Seven", emoji: "🌸", color: "#FFAED0" },
  { number: 8, word: "Eight", emoji: "🐰", color: "#B6D9A0" },
  { number: 9, word: "Nine", emoji: "🍊", color: "#FFC18B" },
  { number: 10, word: "Ten", emoji: "🎈", color: "#B3B2F5" },
];

const challenges = [
  {
    question: "How many apples can you see?",
    emoji: "🍎",
    count: 3,
    options: [2, 3, 5],
  },
  {
    question: "How many butterflies are there?",
    emoji: "🦋",
    count: 4,
    options: [3, 4, 6],
  },
  {
    question: "How many stars can you count?",
    emoji: "⭐",
    count: 5,
    options: [2, 5, 8],
  },
];

export default function NumberSection() {
  const [selected, setSelected] = useState(null);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);

  const currentChallenge = challenges[challengeIndex];

  const speak = (text) => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 0.8;
    speech.pitch = 1.2;

    window.speechSynthesis.speak(speech);
  };

  const selectNumber = (item) => {
    setSelected(item.number);
    speak(`${item.number}. ${item.word}`);
  };

  const checkAnswer = (value) => {
    if (answer !== null) return;

    setAnswer(value);

    if (value === currentChallenge.count) {
      setScore((previous) => previous + 1);
      speak("Amazing! You got it right!");
    } else {
      speak("Good try! Let's try another one!");
    }
  };

  const nextChallenge = () => {
    setChallengeIndex((previous) => (previous + 1) % challenges.length);
    setAnswer(null);
  };

  return (
    <section className="number-section" id="numbers">

      <div className="number-decoration number-cloud-one">☁️</div>
      <div className="number-decoration number-cloud-two">☁️</div>
      <div className="number-decoration number-star-one">✨</div>
      <div className="number-decoration number-star-two">⭐</div>

      <div className="number-container">

        {/* Heading */}
        <motion.div
          className="number-heading"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="number-label">🎈 Welcome to Number Kingdom</span>

          <h2>
            Let's Count
            <span> Together!</span>
          </h2>

          <p>
            Numbers are everywhere! Let's discover them
            with our little explorer.
          </p>
        </motion.div>

        {/* Explorer introduction */}
        <div className="number-intro">
          <motion.div
            className="number-fox"
            animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🦊
          </motion.div>

          <div className="number-message">
            <strong>Hey! Let's count together! 👋</strong>
            <p>
              I have some magical numbers for you.
              Tap a balloon to discover its number!
            </p>
          </div>
        </div>

        {/* Number balloons */}
        <div className="number-grid">
          {numbers.map((item, index) => (
            <motion.button
              type="button"
              key={item.number}
              className={`number-card ${
                selected === item.number ? "number-selected" : ""
              }`}
              style={{ "--number-color": item.color }}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -12, scale: 1.06 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => selectNumber(item)}
            >
              <span className="number-emoji">{item.emoji}</span>
              <span className="number-digit">{item.number}</span>
              <span className="number-word">{item.word}</span>
            </motion.button>
          ))}
        </div>

        {/* Counting challenge */}
        <motion.div
          className="counting-game"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="game-top">
            <div>
              <span className="game-label">🎮 Mini Game</span>
              <h3>Let's Count the Objects!</h3>
            </div>

            <div className="score-box">
              ⭐ Score: {score}
            </div>
          </div>

          <div className="game-question">
            {currentChallenge.question}
          </div>

          <div className="counting-objects">
            {Array.from(
              { length: currentChallenge.count },
              (_, index) => (
                <motion.span
                  key={`${challengeIndex}-${index}`}
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.12 }}
                >
                  {currentChallenge.emoji}
                </motion.span>
              )
            )}
          </div>

          <p className="answer-instruction">
            Choose the correct number!
          </p>

          <div className="answer-options">
            {currentChallenge.options.map((option) => {
              let className = "answer-btn";

              if (answer !== null && option === currentChallenge.count) {
                className += " correct-answer";
              } else if (answer === option) {
                className += " wrong-answer";
              }

              return (
                <motion.button
                  type="button"
                  key={option}
                  className={className}
                  whileHover={answer === null ? { scale: 1.12 } : {}}
                  whileTap={answer === null ? { scale: 0.9 } : {}}
                  onClick={() => checkAnswer(option)}
                  disabled={answer !== null}
                >
                  {option}
                </motion.button>
              );
            })}
          </div>

          {answer !== null && (
            <motion.div
              className="answer-feedback"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {answer === currentChallenge.count ? (
                <span>🎉 Hooray! That's correct! Amazing job!</span>
              ) : (
                <span>💛 Good try! The correct answer is {currentChallenge.count}.</span>
              )}

              <button onClick={nextChallenge}>
                Next Question ➜
              </button>
            </motion.div>
          )}
        </motion.div>

        <div className="number-footer">
          🌟 You're a counting superstar! 🌟
        </div>

      </div>

      <div className="number-bottom-decoration">
        🎈 🌼 🧸 🌻 🎈
      </div>

    </section>
  );
}