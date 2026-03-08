import React from "react";

const JobItem = ({ title, company, score }) => {
  return (
    <div className="flex justify-between items-center bg-[#111a24] p-3 rounded-xl mb-3 hover:bg-[#162231] transition">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-gray-400">{company}</p>
      </div>
      <span className="text-primary font-semibold">{score}</span>
    </div>
  );
};

export default JobItem;
