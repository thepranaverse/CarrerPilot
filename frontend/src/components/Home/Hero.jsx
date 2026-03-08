import React from "react";
import CardComp from "./CardComp";

const Hero = () => {
  return (
    <section className="min-h-[85vh] grid lg:grid-cols-2 items-center gap-10 px-6 sm:px-10 py-12 lg:py-0 max-w-7xl mx-auto">
      {/* LEFT */}
      <div className="space-y-6 text-center lg:text-left">
        <div className="inline-block bg-green-900/30 text-[#00A88F] px-4 py-2 rounded-full text-sm">
          AI-Powered Career Intelligence
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
          Land Your Dream <br /> Job with AI
        </h1>

        <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
          Upload your resume, get AI-powered insights, and discover job
          opportunities tailored to your skills.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
          <button className="bg-[#00A88F] text-black px-6 py-3 rounded-full font-medium">
            Login with LinkedIn
          </button>
          <button className="border border-gray-600 px-6 py-3 rounded-full">
            See How It Works →
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex justify-center">
        <CardComp />
      </div>
    </section>
  );
};

export default Hero;
