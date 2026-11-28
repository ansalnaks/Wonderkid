
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRewards } from "../../context/RewardContext";

const animals = [
  { id: 1, name: "Cat", emoji: "🐱" },
  { id: 2, name: "Dog", emoji: "🐶" },
  { id: 3, name: "Lion", emoji: "🦁" },
  { id: 4, name: "Rabbit", emoji: "🐰" },
  { id: 5, name: "Cat", emoji: "🐱" },
  { id: 6, name: "Dog", emoji: "🐶" },
  { id: 7, name: "Lion", emoji: "🦁" },
  { id: 8, name: "Rabbit", emoji: "🐰" },
];

const shuffleCards = () =>
  [...animals]
    .sort(() => Math.random() - 0.5)
    .map((animal, index) => ({ ...animal, cardId: index }));

export default function MemoryGame() {

    
  const [cards, setCards] = useState(shuffleCards);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const completed = matched.length === cards.length;

  const { completeGame } = useRewards();

useEffect(() => {
  if (completed) {
    completeGame("memory-game", 3);
  }
}, [completed, completeGame]);

  useEffect(() => {
    if (flipped.length !== 2) return;

    setLocked(true);
    setMoves((previous) => previous + 1);

    const [first, second] = flipped;

    if (cards[first].name === cards[second].name) {
      const timer = setTimeout(() => {
        setMatched((previous) => [
          ...previous,
          cards[first].cardId,
          cards[second].cardId,
        ]);
        setFlipped([]);
        setLocked(false);
      }, 500);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setFlipped([]);
      setLocked(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [flipped, cards]);

  const flipCard = (index) => {
    if (
      locked ||
      flipped.includes(index) ||
      matched.includes(cards[index].cardId) ||
      completed
    ) {
      return;
    }

    if (flipped.length < 2) {
      setFlipped((previous) => [...previous, index]);
    }
  };

  const restartGame = () => {
    setCards(shuffleCards());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  };

  const speak = (name) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const message = new SpeechSynthesisUtterance(name);
      message.rate = 0.85;
      window.speechSynthesis.speak(message);
    }
  };

  const stars = moves <= 8 ? 3 : moves <= 12 ? 2 : 1;

  return (
    <section className="memory-section" id="memory-game">
      <div className="memory-container">
        <motion.div
          className="memory-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="memory-tag">🧠 BRAIN POWER</span>
          <h2>
            Memory <span>Match!</span>
          </h2>
          <p>Find the matching animal friends. Let's test your memory!</p>
        </motion.div>

        <div className="memory-stats">
          <div>
            <span>👣 Moves</span>
            <strong>{moves}</strong>
          </div>
          <div>
            <span>⭐ Matches</span>
            <strong>{matched.length / 2} / 4</strong>
          </div>
        </div>

        <div className="memory-board">
          {cards.map((card, index) => {
            const isFlipped = flipped.includes(index);
            const isMatched = matched.includes(card.cardId);

            return (
              <motion.button
                key={card.cardId}
                className={`memory-card ${
                  isFlipped || isMatched ? "revealed" : ""
                } ${isMatched ? "matched" : ""}`}
                onClick={() => {
                  flipCard(index);
                  if (!isFlipped && !isMatched && !locked) {
                    speak(card.name);
                  }
                }}
                whileHover={!isMatched ? { y: -5 } : {}}
                whileTap={!isMatched ? { scale: 0.95 } : {}}
                disabled={locked || isMatched || isFlipped}
              >
                <span className="memory-card-inner">
                  <span className="memory-card-front">?</span>
                  <span className="memory-card-back">
                    <span className="animal-emoji">{card.emoji}</span>
                    <span className="animal-name">{card.name}</span>
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {completed && (
            <motion.div
              className="memory-success"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="memory-celebration">🎉 🏆 🎉</div>
              <h3>You are a Memory Master!</h3>
              <p>You found all four animal pairs!</p>

              <div className="earned-stars">
                {"⭐".repeat(stars)}
              </div>

              <p>
                You completed the game in <strong>{moves}</strong> moves.
              </p>

              <button onClick={restartGame}>Play Again ↻</button>
            </motion.div>
          )}
        </AnimatePresence>

        {!completed && (
          <div className="memory-bottom">
            <p>💡 Remember where each animal is hiding!</p>
            <button onClick={restartGame}>Restart Game ↻</button>
          </div>
        )}

        <motion.div
          className="memory-mascot"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          🦊
          <span>Great thinking, little explorer!</span>
        </motion.div>
      </div>
    </section>
  );
}
