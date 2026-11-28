import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import { useEffect } from "react";
import { useRewards } from "../../context/RewardContext";

const gameRounds = [
  {
    target: "Rabbit",
    targetEmoji: "🐰",
    hint: "Look for the character with long ears!",
    options: [
      { name: "Bear", emoji: "🐻" },
      { name: "Rabbit", emoji: "🐰" },
      { name: "Fox", emoji: "🦊" },
      { name: "Lion", emoji: "🦁" },
    ],
  },
  {
    target: "Elephant",
    targetEmoji: "🐘",
    hint: "Look for the character with a long trunk!",
    options: [
      { name: "Monkey", emoji: "🐵" },
      { name: "Cat", emoji: "🐱" },
      { name: "Elephant", emoji: "🐘" },
      { name: "Dog", emoji: "🐶" },
    ],
  },
  {
    target: "Butterfly",
    targetEmoji: "🦋",
    hint: "Look for the colourful flying friend!",
    options: [
      { name: "Butterfly", emoji: "🦋" },
      { name: "Fish", emoji: "🐠" },
      { name: "Duck", emoji: "🦆" },
      { name: "Frog", emoji: "🐸" },
    ],
  },
  {
    target: "Panda",
    targetEmoji: "🐼",
    hint: "Look for the black and white friend!",
    options: [
      { name: "Tiger", emoji: "🐯" },
      { name: "Panda", emoji: "🐼" },
      { name: "Horse", emoji: "🐴" },
      { name: "Sheep", emoji: "🐑" },
    ],
  },
  {
    target: "Giraffe",
    targetEmoji: "🦒",
    hint: "Look for the animal with a very long neck!",
    options: [
      { name: "Deer", emoji: "🦌" },
      { name: "Zebra", emoji: "🦓" },
      { name: "Giraffe", emoji: "🦒" },
      { name: "Koala", emoji: "🐨" },
    ],
  },
];



export default function CharacterFinding() {
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentRound = gameRounds[round];

  const speak = (message) => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.rate = 0.85;
    speech.pitch = 1.2;

    window.speechSynthesis.speak(speech);
  };

  const { completeGame } = useRewards();

useEffect(() => {
  if (completed) {
    completeGame("character-finding", 3);
  }
}, [completed, completeGame]);

  const checkCharacter = (character) => {
    if (selected || completed) return;

    setSelected(character.name);

    if (character.name === currentRound.target) {
      setScore((previous) => previous + 1);
      speak(`Hooray! You found the ${character.name}!`);
    } else {
      speak("Oops! That's not the one. Try the correct character!");
    }
  };

  const nextRound = () => {
    if (round === gameRounds.length - 1) {
      setCompleted(true);
      speak("Wonderful! You completed the adventure!");
    } else {
      setRound((previous) => previous + 1);
      setSelected(null);
    }
  };

  const restartGame = () => {
    setRound(0);
    setSelected(null);
    setScore(0);
    setCompleted(false);
  };

  const isCorrect = selected === currentRound.target;

  return (
    <section className="finding-section" id="activities">

      <div className="finding-decoration decoration-one">🌳</div>
      <div className="finding-decoration decoration-two">☁️</div>
      <div className="finding-decoration decoration-three">🌼</div>

      <div className="finding-container">

        {/* Heading */}
        <motion.div
          className="finding-heading"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="finding-label">
            🔎 Detective Adventure
          </span>

          <h2>
            Find the Hidden
            <span> Friend!</span>
          </h2>

          <p>
            Let's play a fun guessing game with our animal friends.
            Can you find the right character?
          </p>
        </motion.div>

        {/* Game board */}
        <div className="finding-game">

          <div className="finding-topbar">
            <div className="level-info">
              <span>🌟 Adventure Level</span>
              <strong>{round + 1} / {gameRounds.length}</strong>
            </div>

            <div className="finding-score">
              ⭐ {score} Points
            </div>
          </div>

          <div className="progress-track">
            <motion.div
              className="progress-fill"
              animate={{
                width: `${((round + 1) / gameRounds.length) * 100}%`,
              }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <AnimatePresence mode="wait">
            {!completed ? (
              <motion.div
                key={round}
                className="finding-content"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >

                {/* Fox character */}
                <div className="detective-area">
                  <motion.div
                    className="detective-fox"
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                    }}
                  >
                    🦊
                    <span>🔎</span>
                  </motion.div>

                  <div className="detective-message">
                    <strong>Hey Detective! 👋</strong>

                    <h3>
                      Can you find the{" "}
                      <span>{currentRound.target}?</span>
                    </h3>

                    <p>{currentRound.hint}</p>
                  </div>
                </div>

                {/* Character options */}
                <div className="character-options">
                  {currentRound.options.map((character, index) => {
                    const isSelected = selected === character.name;
                    const isTarget = character.name === currentRound.target;

                    let cardClass = "character-option";

                    if (selected && isSelected && isCorrect) {
                      cardClass += " option-correct";
                    }

                    if (selected && isSelected && !isCorrect) {
                      cardClass += " option-wrong";
                    }

                    if (selected && isTarget) {
                      cardClass += " option-reveal";
                    }

                    return (
                      <motion.button
                        type="button"
                        key={character.name}
                        className={cardClass}
                        disabled={selected !== null}
                        onClick={() => checkCharacter(character)}
                        whileHover={
                          !selected
                            ? { scale: 1.08, y: -8, rotate: 3 }
                            : {}
                        }
                        whileTap={!selected ? { scale: 0.92 } : {}}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <span className="option-emoji">
                          {character.emoji}
                        </span>

                        <span className="option-name">
                          {character.name}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Feedback */}
                <AnimatePresence>
                  {selected && (
                    <motion.div
                      className={`finding-feedback ${
                        isCorrect ? "feedback-success" : "feedback-error"
                      }`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <span>
                        {isCorrect
                          ? "🎉 Amazing! You found the right friend!"
                          : `💛 Good try! The ${currentRound.target} is highlighted above!`}
                      </span>

                      <button onClick={nextRound}>
                        {round === gameRounds.length - 1
                          ? "Finish Adventure 🏆"
                          : "Next Adventure ➜"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            ) : (
              <motion.div
                className="game-completed"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="completion-confetti">
                  🎉 ⭐ 🎊 🌈 🎉
                </div>

                <div className="completion-character">🦊</div>

                <h2>Adventure Completed!</h2>

                <p>
                  You found {score} out of {gameRounds.length} characters!
                </p>

                <div className="final-score">
                  ⭐ {score} / {gameRounds.length}
                </div>

                <button onClick={restartGame}>
                  Play Again 🔄
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        <div className="finding-footer">
          🌟 Every little explorer is a great detective! 🌟
        </div>

      </div>
    </section>
  );
}