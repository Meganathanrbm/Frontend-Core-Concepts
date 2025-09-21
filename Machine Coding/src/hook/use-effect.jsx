import React, { useRef } from "react";

// compare the previous dependceny with new one
// if any chnage call the cb func otherwise wont

const useCustEffect = (cb, deps = []) => {
  const prevDeps = useRef(null);
  let isNewDeps =
    prevDeps.current?.length != deps.length ||
    deps.some((item, i) => item != prevDeps.current[i]);
  if (isNewDeps) {
    prevDeps.current = [...deps];
    Promise.resolve().then(() => cb());
  }
};

export default useCustEffect;
