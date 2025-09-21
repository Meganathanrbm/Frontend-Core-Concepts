import React, { useReducer, useRef } from "react";

const useCustState = (initialValue) => {
  // initial state to store the values
  const stateRef = useRef(null);
  if (!stateRef.current) {
    stateRef.current = initialValue;
  }
  // to trigger the re-render
  const [_, forceRender] = useReducer((x) => x + 1, 0);
  // function to update the value
  function setValue(newValue) {
    // check the argument if its function pass the current value into it
    if (typeof newValue === "function") {
      stateRef.current = newValue(stateRef.current);
      console.log(stateRef.current);
    } else {
      // else update the current value
      stateRef.current = newValue;
    }
    forceRender(); // trigger re-render
  }
  return [stateRef.current, setValue];
};

export default useCustState;
