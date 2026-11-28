import Navbar from "../components/common/Navbar";
import Hero from "../components/home/Hero";
import AlphabetSection from "../components/home/AlphabetSection";
import NumberSection from "../components/home/NumberSection";
import CharacterFinding from "../components/home/CharacterFinding";
import ColorShapeAdventure from "../components/home/ColorShapeAdventure";
import MemoryGame from "../components/games/MemoryGame";
import RewardsDashboard from "../components/home/RewardsDashboard";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <AlphabetSection />
        <NumberSection/>
        <CharacterFinding/>
        <ColorShapeAdventure/>
        <MemoryGame/>

       <RewardsDashboard/>
      </main>
    </>
  );
}