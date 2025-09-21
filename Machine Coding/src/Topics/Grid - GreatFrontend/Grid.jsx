import React from "react";

const Cell = ({ value, item, filled, label, handleClick }) => {
  return (
    <button
      aria-label={label}
      role="button"
      onClick={() => item != 0 && handleClick(value)}
      className={`${filled ? "bg-green-500" : ""} p-12 ${
        item ? "cursor-pointer border border-black" : "cursor-default border-0"
      }`}
    ></button>
  );
};

export default Cell;
