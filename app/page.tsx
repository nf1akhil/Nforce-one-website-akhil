import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import SharedHand from "@/components/SharedHand";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      {/* Hero + following sections share one robotic hand: it sits in a sticky
          layer behind them (SharedHand) and rides down as the user scrolls. */}
      <div className="relative">
        <SharedHand />
        <Hero />
        <Capabilities />
      </div>
    </main>
  );
}
