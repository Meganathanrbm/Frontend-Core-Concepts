import React, { useEffect, useState } from "react";
import Progressbox from "./Progressbox";

const ProgressBar = () => {
  const [percentage, setPercentage] = useState(0);
  const [onComplete, setOnComplete] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => {
      setPercentage((prev) => prev + 1);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex  flex-col justify-center items-center m-auto p-10">
      <h3 className="text-center mb-4">Progress Bar</h3>
      <Progressbox
        value={percentage}
        onComplete={() => setOnComplete(true)}
        onStart={() => {}}
        primaryColor={""}
        // onReach={}
      />
      <p>{onComplete ? "Completed" : "...loading"}</p>
    </div>
  );
};

export default ProgressBar;
