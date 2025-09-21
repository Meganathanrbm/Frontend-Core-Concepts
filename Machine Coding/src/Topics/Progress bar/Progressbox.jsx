import React, { useEffect, useState } from "react";

const MIN = 0;
const MAX = 100;
const Progressbox = ({ value, onComplete = () => {} }) => {
  const [percentage, setPercentage] = useState(value);
  useEffect(() => {
    const percentage = Math.min(MAX, Math.max(value, MIN));
    setPercentage(percentage);
    if (value >= MAX) {
      onComplete();
    }
  }, [value]);

  return (
    <div className="w-[500px] relative rounded-2xl border border-gray-400 overflow-hidden bg-gray-300">
      <div
        // style={{ percentage: `${percentage}%` }} performance issue
        style={{
          transform: `scaleX(${percentage / 100})`,
          transformOrigin: "left",
        }}
        aria-label="progressbar"
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={percentage}
        className={`h-full py-4 left-0 top-0 bg-green-500`}
      ></div>
      <span
        style={value > 50 ? { color: "white" } : { color: "black" }}
        className="absolute left-1/2 top-1/2 z-10 -translate-1/2 "
      >
        {Math.min(MAX, Math.max(value, MIN))}%
      </span>
    </div>
  );
};

export default Progressbox;
