import React from "react";
import JobItem from "./JobItem";

const CardComp = () => {
  return (
    <div className="bg-cardBg w-full max-w-sm sm:max-w-md rounded-2xl p-6 shadow-2xl border border-gray-800 mt-8">
      {/* Mac style dots */}
      <div className="flex gap-2 mb-4">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
      </div>

      <h3 className="text-sm text-gray-400 mb-4">CareerPilot Dashboard</h3>

      {/* Resume Score */}
      <div className="bg-[#111a24] p-4 rounded-xl mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-300">Resume Score</span>
          <span className="text-primary font-bold text-lg">92%</span>
        </div>

        <div className="w-full bg-gray-700 h-2 rounded-full">
          <div className="bg-primary h-2 rounded-full w-[92%]"></div>
        </div>
      </div>

      {/* Top Skills */}
      <div className="mb-6 flex flex-wrap gap-2 overflow-x-auto">
        <p className="text-gray-400 text-sm mb-3">Top Skills Detected</p>
        <div className="flex flex-wrap gap-2">
          {["React", "TypeScript", "Node.js", "Python", "AWS"].map((skill) => (
            <span
              key={skill}
              className="bg-[#111a24] px-3 py-1 rounded-full text-sm text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Job Matches */}
      <div>
        <p className="text-gray-400 text-sm mb-3">Job Matches</p>

        <JobItem
          title="Senior Frontend Engineer"
          company="TechCorp"
          score="95%"
        />

        <JobItem title="Full Stack Developer" company="StartupAI" score="89%" />

        <JobItem title="Software Architect" company="CloudBase" score="84%" />
      </div>
    </div>
  );
};

export default CardComp;
