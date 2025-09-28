import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import CTA from "./components/CTA";

const App: React.FC = () => {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features />
      <CTA />
    </div>
  );
};

export default App;
