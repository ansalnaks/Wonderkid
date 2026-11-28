
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const RewardContext = createContext(null);

const initialProgress = {
  stars: 0,
  completedGames: [],
};

export function RewardProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem("wonderkids-progress");
      return saved ? JSON.parse(saved) : initialProgress;
    } catch {
      return initialProgress;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "wonderkids-progress",
      JSON.stringify(progress)
    );
  }, [progress]);

  const completeGame = (gameId, earnedStars = 3) => {
    setProgress((previous) => {
      // Don't award stars again for an already completed game.
      if (previous.completedGames.includes(gameId)) {
        return previous;
      }

      return {
        stars: previous.stars + earnedStars,
        completedGames: [...previous.completedGames, gameId],
      };
    });
  };

  const resetProgress = () => {
    setProgress(initialProgress);
  };

  return (
    <RewardContext.Provider
      value={{ progress, completeGame, resetProgress }}
    >
      {children}
    </RewardContext.Provider>
  );
}

export function useRewards() {
  const context = useContext(RewardContext);

  if (!context) {
    throw new Error("useRewards must be used inside RewardProvider");
  }

  return context;
}
