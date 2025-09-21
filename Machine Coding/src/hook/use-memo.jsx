import React from "react";
import { useRef } from "react";

const useCustMemo = (cb, deps = []) => {
  //  variabel or state -> cached value
  const memoizedRef = useRef(null);

  let isDepsChange =
    memoizedRef.current?.prevDeps.length != deps.length ||
    deps.some((dep, i) => dep != memoizedRef.current?.prevDeps[i]);

  if (isDepsChange || !memoizedRef.current) {
    memoizedRef.current = {
      value: cb(),
      prevDeps: [...deps],
    };
  }
  // return memorishe value
  return memoizedRef.current.value;
};
export default useCustMemo;
