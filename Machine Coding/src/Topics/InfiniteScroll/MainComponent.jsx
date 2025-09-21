import React, { useEffect, useRef, useState } from "react";
import CardWraper from "./CardWraper";
import Shhimmer from "./Shhimmer";

const MainComponent = () => {
  const [data, setData] = useState([]);
  const isScrollEndRef = useRef(false);
  const [isLoading, setIsLoading] = useState(false);
  const fetchData = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("https://meme-api.com/gimme/20");
      const responseData = await response.json();
      setIsLoading(false);
      setData((prev) => [...prev, ...responseData.memes]);
    } catch (error) {
      console.log("Unable to fetch", error);
    }
  };

  function throttle(fn, delay) {
    let lastCall = 0; // closure
    return function (...args) {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        fn.apply(this, args); // calling with this
      }
    };
  }
  const throtledFn = throttle(fetchData, 500);
  const handleScroll = () => {
    // window.scrollY - height of the window scrolled
    // window.innerHeight - height of the view or visible window
    // document.body.scrollHeight - total height of the dom body
    if (window.scrollY + window.innerHeight >= document.body.scrollHeight) {
      throtledFn();
      isScrollEndRef.current = true;
    }
  };
  useEffect(() => {
    // if (isScrollEnd)
    fetchData();
    document.addEventListener("scroll", handleScroll);

    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full mt-8 h-full">
      <div className="flex w-full  h-full gap-8 items-center justify-center flex-wrap">
        {data.map((meme, i) => (
          <CardWraper key={i} data={meme} />
        ))}
        {isLoading && <Shhimmer />}
      </div>
    </div>
  );
};

export default MainComponent;
