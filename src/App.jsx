
import Home from "./pages/Home";
import { RewardProvider } from "./context/RewardContext";

function App() {
  return (
    <RewardProvider>
      <Home />
    </RewardProvider>
  );
}

export default App;
