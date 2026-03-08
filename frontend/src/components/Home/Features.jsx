import React, { useEffect, useRef, useState } from "react";
import { Brain, Target, Briefcase } from "lucide-react";

export default function CareerFeaturesPage() {
  const features = [
    {
      icon: Brain,
      title: "AI Resume Analysis",
      description:
        "Our AI reads and scores your resume, highlighting strengths and areas for improvement with detailed, actionable feedback.",
    },
    {
      icon: Target,
      title: "Skill Gap Detection",
      description:
        "Discover which skills you need to develop to match your target roles. Get personalized learning recommendations.",
    },
    {
      icon: Briefcase,
      title: "Smart Job Matching",
      description:
        "Get matched with job listings that align with your experience, skills, and career goals automatically.",
    },
  ];

  return (
    <div
      id="features"
      className="min-h-screen bg-linear-to-b from-black via-zinc-950 to-black text-white px-6 py-16 mt-6"
    >
      <Header />
      <FeaturesGrid features={features} />
    </div>
  );
}

function Header() {
  return (
    <div className="max-w-5xl mx-auto text-center mb-16">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight opacity-0 animate-fadeInDown">
        Everything you need to advance your career
      </h1>
      <p className="mt-4 text-zinc-400 text-base sm:text-lg opacity-0 animate-fadeInUp delay-200">
        Powered by advanced AI to give you an unfair advantage in your job
        search.
      </p>
    </div>
  );
}

function FeaturesGrid({ features }) {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <AnimatedCard key={index} feature={feature} delay={index * 150} />
      ))}
    </div>
  );
}

function AnimatedCard({ feature, delay }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const Icon = feature.icon;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`bg-zinc-900/70 backdrop-blur-lg border border-zinc-800 rounded-2xl p-8 shadow-lg transform transition-all duration-700 hover:shadow-2xl hover:scale-105 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-900/40 mb-6">
        <Icon className="text-emerald-400 w-6 h-6" />
      </div>
      <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
      <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
        {feature.description}
      </p>
    </div>
  );
}

/* Add these animations to your global CSS (e.g., index.css):

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeInDown {
  animation: fadeInDown 0.6s ease forwards;
}

.animate-fadeInUp {
  animation: fadeInUp 0.6s ease forwards;
}

.delay-200 {
  animation-delay: 0.2s;
}

*/
