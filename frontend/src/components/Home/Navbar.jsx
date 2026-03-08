import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-10 py-3 border-b border-gray-800 bg-black ">
      <a href="#" className="flex items-center gap-2 ml-6">
        <div className="bg-[#00A88F] w-8 h-8 rounded-lg flex size-8 items-center justify-center bg-primary">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-5 text-primary-foreground"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5Z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <button
          onClick={navigate("/")}
          className="text-lg font-semibold text-foreground cursor-pointer"
        >
          CareerPilot
        </button>
      </a>

      <div className="hidden md:flex items-center gap-8 text-gray-300 font-semibold mb-1 ">
        <a
          href="#features"
          className="hover:text-white"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("features")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Features
        </a>
        <a
          href="#howItWorks"
          className="hover:text-white"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("howItWorks")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          How It Works
        </a>
        <a
          href="#results"
          className="hover:text-white"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("results")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Results
        </a>
        <a
          href="#CTA"
          className="hover:text-white bg-[#00A88F] rounded-2xl p-2"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("CTA")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Get Started
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
