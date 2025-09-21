import React from "react";

const Shhimmer = () => {
  return (
    <>
      {new Array(20).fill("_").map((_, i) => (
        <div
          key={i}
          className="w-[300px] flex flex-col border-2 rounded-xl border-gray-300 items-center my-4 h-[280px] animate-pulse"
        >
          <div className="h-[200px] w-[250px] bg-gray-300 rounded-md mb-2"></div>
          <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
        </div>
      ))}
    </>
  );
};

export default Shhimmer;
