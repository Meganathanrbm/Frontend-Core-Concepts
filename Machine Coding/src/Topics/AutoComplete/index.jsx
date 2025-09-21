import React, { useEffect, useState } from "react";

// onchange listern for the keyboard change.
// and if the value changes hit the api call show the autocomplete texts
// * Performance Optimize it by using debounce to reduce the api call
// Debounce ensures a function is executed only after a specified delay has passed since the last time it was called.
// If the function keeps getting triggered during that delay, the timer resets.
// further optimise it by using LRU cache ( Least Recently Used cache)
// js debounce
const debounce = (fn, delay) => {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
};


const AutoComplete = () => {
  const [cacheMap, setCacheMap] = useState({});
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);

  const fetchdata = async () => {
    if (cacheMap[input]) {
      setResults(cacheMap[input]);
      return;
    } else {
      try {
        const url = `https://www.google.com/complete/search?client=firefox&q=${input}`;
        const res = await fetch(url);
        const data = await res.json();
        setResults(data[1]);
        setCacheMap((prev) => ({
          ...prev,
          [input]: data[1],
        }));
      } catch (error) {
        console.log("fetch error", error);
      }
    }
  };
  // js

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchdata();
    }, 200); //* delay

    return () => clearTimeout(timer);
  }, [input]);

  const handleChange = (value) => {
    setInput(value);
  };
  return (
    <div className="flex p-10 justify-center items-center">
      <div className="w-[350px] p-4">
        <div className="">
          <input
            className="p-2 border border-gray-500 rounded-md w-full"
            type="text"
            value={input}
            placeholder="Search Something..."
            onChange={(e) => handleChange(e.target.value)}
          />
        </div>
        <div className="">
          {results.map((result, i) => (
            <p key={i} className="my-2">
              {result}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AutoComplete;
