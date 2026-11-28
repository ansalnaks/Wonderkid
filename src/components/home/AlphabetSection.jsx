import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const letters = [
  { letter: "A", word: "Apple", emoji: "🍎", color: "#FF9B9B" },
  { letter: "B", word: "Butterfly", emoji: "🦋", color: "#A9B8FF" },
  { letter: "C", word: "Cat", emoji: "🐱", color: "#FFD078" },
  { letter: "D", word: "Dog", emoji: "🐶", color: "#91D9B5" },
  { letter: "E", word: "Elephant", emoji: "🐘", color: "#D2A8F5" },
  { letter: "F", word: "Fish", emoji: "🐠", color: "#8ED9E9" },
];

export default function AlphabetSection() {
  const sectionRef = useRef(null);
  const [selected, setSelected] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const foxY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [100, 0, -100]
  );

  const foxRotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-15, 0, 15]
  );

  const speakLetter = (item) => {
    setSelected(item.letter);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();

      const speech = new SpeechSynthesisUtterance(
        `${item.letter}. ${item.word}`
      );

      speech.rate = 0.8;
      speech.pitch = 1.2;
      speechSynthesis.speak(speech);
    }
  };

  return (
    <section className="alphabet-section" id="alphabets" ref={sectionRef}>

      {/* Background decorations */}
      <div className="forest-cloud cloud-a">☁️</div>
      <div className="forest-cloud cloud-b">☁️</div>
      <div className="forest-sun">☀️</div>

      <div className="alphabet-container">

        {/* Section heading */}
        <motion.div
          className="alphabet-heading"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">🌳 Welcome to the forest</span>

          <h2>
            Let's Explore the
            <span> Alphabet!</span>
          </h2>

          <p>
            Our little explorer has discovered some magical letters.
            Can you learn them?
          </p>
        </motion.div>

        {/* Character and message */}
        <div className="alphabet-character-row">

          <motion.div
            className="forest-fox"
            style={{
              y: foxY,
              rotate: foxRotate,
            }}
          >
            <div className="fox-circle">🦊</div>
          </motion.div>

          <motion.div
            className="fox-message"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span>Hi, little explorer! 👋</span>
            <p>
              Look! I found some magical letters.
              Tap each letter and let's learn together!
            </p>
          </motion.div>

        </div>

        {/* Alphabet cards */}
        <div className="alphabet-grid">
          {letters.map((item, index) => (
            <motion.button
              type="button"
              key={item.letter}
              className={`alphabet-card ${
                selected === item.letter ? "selected" : ""
              }`}
              style={{ "--card-color": item.color }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -12, rotate: index % 2 === 0 ? -3 : 3 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => speakLetter(item)}
            >
              <span className="alphabet-emoji">{item.emoji}</span>

              <span className="alphabet-letter">
                {item.letter}
              </span>

              <span className="alphabet-word">
                {item.word}
              </span>

              <span className="alphabet-sound">🔊 Tap to hear</span>
            </motion.button>
          ))}
        </div>

        <motion.div
          className="alphabet-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span>⭐</span>
          Great job, little learner!
          <span>⭐</span>
        </motion.div>

      </div>

      <div className="forest-bottom">
        🌳 🌷 🌼 🌳 🌻 🌳 🌷 🌼
      </div>
    </section>
  );
}