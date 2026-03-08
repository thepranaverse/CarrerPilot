import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Features from "./Features";
import CareerFeaturesPage from "./CareerFeaturesPage";
import Results from "./Results";
import CTASection from "./CTASection";
import Footer from "./Footer";

const Home = () => {
  return (
    <div>
      <div className="min-h-screen bg-linear-to-br from-[#041014] via-[#051a17] to-black text-white">
        <Navbar />
        <Hero />
        <Features />
        <CareerFeaturesPage />
        <Results />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
