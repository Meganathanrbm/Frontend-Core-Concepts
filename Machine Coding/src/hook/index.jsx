import React, { useEffect } from "react";
import { useMemo } from "react";
import { useState } from "react";
import useCustMemo from "./use-memo";
import useCustState from "./use-state";
import useCustEffect from "./use-effect";

const Dashboard = () => {
  const [counter1, setCounter1] = useCustState(0);
  const [counter2, setCounter2] = useCustState(100);

  const squre = useCustMemo(() => {
    console.log("Expensive function");
    return counter1 * counter1;
  }, [counter1]);

  useEffect(() => {
    console.log("only execute on counter 1 change");
  }, [counter1]);

  useCustEffect(() => {
    console.log("only execute on counter 2 change");
  }, [counter2]);
  return (
    <div className="p-0 flex gap-4 flex-col m-auto max-w-xs">
      <h2>Counter 1 :{counter1}</h2>
      <button
        className="bg-gray-500 cursor-pointer text-white px-6 py-2"
        onClick={() => setCounter1((prev) => prev + 1)}
      >
        Increment
      </button>
      <h2>Square {squre}</h2>
      <h2>Counter 2 :{counter2}</h2>
      <button
        className="bg-gray-500 cursor-pointer text-white px-6 py-2"
        onClick={() => setCounter2((prev) => prev - 1)}
      >
        Decrement
      </button>
      <h2>Counter 2 :{counter2}</h2>
    </div>
  );
};

export default Dashboard;
