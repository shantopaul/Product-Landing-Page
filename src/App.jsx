import ComparisonTable from "./components/ComparisonTable.jsx";
import CounterSection from "./components/CounterSection.jsx";
import CTA from "./components/CTA.jsx";
import FAQ from "./components/FAQ.jsx";
import Features from "./components/Features.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Navbar from "./components/Navbar.jsx";
import Pricing from "./components/Pricing.jsx";
import SignupForm from "./components/SignupForm.jsx";
import Testimonials from "./components/Testimonials.jsx";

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
        <Pricing />
        <Testimonials />
        <SignupForm />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
