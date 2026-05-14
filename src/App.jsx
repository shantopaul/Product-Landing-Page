import ComparisonTable from "./components/ComparisonTable.jsx";
import CounterSection from "./components/CounterSection.jsx";
import Features from "./components/Features.jsx";
import Hero from "./components/Hero.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <CounterSection />
        <HowItWorks />
        <ComparisonTable />
      </main>
    </div>
  );
}

export default App;
