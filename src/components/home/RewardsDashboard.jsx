
import { motion } from "framer-motion";
import { FaStar, FaTrophy, FaGamepad } from "react-icons/fa";
import { useRewards } from "../../context/RewardContext";

const activities = [
  { id: "character-finding", name: "Character Finding", emoji: "🦊" },
  { id: "color-shapes", name: "Colours & Shapes", emoji: "🎨" },
  { id: "memory-game", name: "Memory Match", emoji: "🧠" },
];

const badges = [
  { name: "First Steps", emoji: "👣", required: 1 },
  { name: "Little Explorer", emoji: "🧭", required: 2 },
  { name: "Super Learner", emoji: "🏅", required: 3 },
];

export default function RewardsDashboard() {
  const { progress, resetProgress } = useRewards();

  const completedCount = progress.completedGames.length;
  const totalGames = activities.length;
  const percentage = (completedCount / totalGames) * 100;

  const unlockedBadges = badges.filter(
    (badge) => completedCount >= badge.required
  );

  return (
    <section className="rewards-section" id="rewards">
      <div className="rewards-container">
        <motion.div
          className="rewards-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>🏆 YOUR ACHIEVEMENTS</span>
          <h2>My <strong>WonderKids</strong> Rewards!</h2>
          <p>Every little step makes you a learning superstar!</p>
        </motion.div>

        <div className="rewards-summary">
          <motion.div
            className="reward-stat star-stat"
            whileHover={{ y: -6 }}
          >
            <FaStar />
            <div>
              <strong>{progress.stars}</strong>
              <span>Total Stars</span>
            </div>
          </motion.div>

          <motion.div
            className="reward-stat game-stat"
            whileHover={{ y: -6 }}
          >
            <FaGamepad />
            <div>
              <strong>{completedCount}/{totalGames}</strong>
              <span>Games Completed</span>
            </div>
          </motion.div>

          <motion.div
            className="reward-stat trophy-stat"
            whileHover={{ y: -6 }}
          >
            <FaTrophy />
            <div>
              <strong>{unlockedBadges.length}</strong>
              <span>Badges Earned</span>
            </div>
          </motion.div>
        </div>

        <div className="learning-progress">
          <div className="progress-heading">
            <h3>My Learning Journey 🚀</h3>
            <strong>{Math.round(percentage)}%</strong>
          </div>

          <div className="rewards-progress-track">
            <motion.div
              className="rewards-progress-fill"
              initial={{ width: 0 }}
              whileInView={{ width: `${percentage}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            />
          </div>

          <p>
            {completedCount === totalGames
              ? "Amazing! You completed every adventure! 🎉"
              : `Complete ${totalGames - completedCount} more game(s) to finish your journey!`}
          </p>
        </div>

        <div className="activity-rewards">
          <h3>My Adventures</h3>

          <div className="activity-reward-grid">
            {activities.map((activity) => {
              const isCompleted = progress.completedGames.includes(
                activity.id
              );

              return (
                <div
                  className={`activity-reward ${
                    isCompleted ? "activity-done" : ""
                  }`}
                  key={activity.id}
                >
                  <span className="activity-emoji">
                    {activity.emoji}
                  </span>

                  <div>
                    <h4>{activity.name}</h4>
                    <p>
                      {isCompleted
                        ? "Adventure completed!"
                        : "Waiting for your adventure"}
                    </p>
                  </div>

                  <span className="activity-status">
                    {isCompleted ? "⭐ Done" : "🔒"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="badge-area">
          <h3>My Achievement Badges 🏅</h3>

          <div className="badge-grid">
            {badges.map((badge) => {
              const unlocked = completedCount >= badge.required;

              return (
                <motion.div
                  key={badge.name}
                  className={`achievement-badge ${
                    unlocked ? "badge-unlocked" : "badge-locked"
                  }`}
                  whileHover={unlocked ? { scale: 1.08 } : {}}
                >
                  <span>{unlocked ? badge.emoji : "🔒"}</span>
                  <strong>{badge.name}</strong>
                  <small>
                    {unlocked
                      ? "Unlocked!"
                      : `Complete ${badge.required} game(s)`}
                  </small>
                </motion.div>
              );
            })}
          </div>
        </div>

        <button
          className="reset-rewards"
          onClick={() => {
            if (window.confirm("Are you sure you want to reset all rewards?")) {
              resetProgress();
            }
          }}
        >
          Reset My Progress ↻
        </button>
      </div>
    </section>
  );
}
