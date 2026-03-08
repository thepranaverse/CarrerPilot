import React, { useEffect, useState } from "react";

function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);

    const updateCounter = () => {
      start += increment;
      if (start < target) {
        setCount(Math.floor(start));
        requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [target, duration]);

  return count;
}

export default function StatsSection() {
  const resumes = useCounter(10000);
  const accuracy = useCounter(85);
  const jobs = useCounter(5000);

  return (
    <div id="results" className="bg-black py-20 px-6 mb-5 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <StatCard
          value={`${resumes.toLocaleString()}+`}
          label="Resumes Analyzed"
        />
        <StatCard value={`${accuracy}%`} label="Match Accuracy" />
        <StatCard value={`${jobs.toLocaleString()}+`} label="Jobs Matched" />
      </div>
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center shadow-lg">
      <h3 className="text-4xl md:text-5xl font-bold text-emerald-400">
        {value}
      </h3>
      <p className="mt-4 text-zinc-400 text-sm md:text-base">{label}</p>
    </div>
  );
}
