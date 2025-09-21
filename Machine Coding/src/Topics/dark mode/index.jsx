import React, { useState } from "react";

//* need to set this in css file
//* @custom-variant dark (&:where(.dark, .dark *));

const DarkMode = () => {
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  );

  const handleToggle = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      setIsDark(false);
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  };
  return (
    <div className="bg-white dark:bg-gray-500">
      <div className="text-black dark:text-slate-100">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
        perspiciatis omnis blanditiis nihil esse nulla cum illo, maxime vitae
        ipsa modi, architecto distinctio tempore magni molestiae quae fugiat
        minima dolorem!
      </div>
      <div className="">
        <button
          onClick={handleToggle}
          className="py-2 cursor-pointer rounded-md m-2 px-6 bg-amber-600"
        >
          Toggle
        </button>
      </div>
    </div>
  );
};

export default DarkMode;
