import React from "react";
import {
  Brain,
  Target,
  Briefcase,
  Linkedin,
  Upload,
  Sparkles,
} from "lucide-react";

export default function CareerFeaturesPage() {
  const steps = [
    {
      icon: Linkedin,
      number: "01",
      title: "Login with LinkedIn",
      description:
        "Connect your LinkedIn profile to get started in seconds. We securely import your professional data.",
    },
    {
      icon: Upload,
      number: "02",
      title: "Upload Resume",
      description:
        "Upload your resume in any format. Our AI instantly begins analyzing your experience and skills.",
    },
    {
      icon: Sparkles,
      number: "03",
      title: "Get Insights & Apply",
      description:
        "Receive personalized insights, skill recommendations, and job matches tailored just for you.",
    },
  ];

  return (
    <div
      id="howItWorks"
      className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white px-6 py-16 space-y-32"
    >
      <HowItWorksSection steps={steps} />
    </div>
  );
}

function HowItWorksSection({ steps }) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-3xl sm:text-4xl font-bold">How it works</h2>
        <p className="mt-4 text-zinc-400">
          Three simple steps to transform your job search.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-16">
        {/* Connecting line (desktop only) */}
        <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-zinc-800" />

        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="relative text-center">
              <div className="relative inline-flex items-center justify-center">
                <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-lg">
                  <Icon className="w-8 h-8 text-emerald-400" />
                </div>
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-black text-xs font-bold px-2 py-1 rounded-full">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
              <p className="mt-3 text-zinc-400 text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
