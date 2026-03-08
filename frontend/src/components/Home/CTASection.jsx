import React from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CTASection() {
  const navigate = useNavigate();
  return (
    <section id="CTA" className="bg-black px-6 py-24 mt-3">
      <div className="max-w-5xl mx-auto">
        <div className="bg-linear-to-br from-zinc-900 to-black border border-zinc-800 rounded-3xl px-8 py-16 text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Ready to Boost Your Career?
          </h2>

          <p className="mt-6 text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Join thousands of professionals who have transformed their job
            search with AI-powered insights.
          </p>

          <div className="mt-10">
            <button
              onClick={() => navigate("/auth")}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
