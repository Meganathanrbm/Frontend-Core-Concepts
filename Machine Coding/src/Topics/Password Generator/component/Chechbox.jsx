import React from "react";

const Chechbox = ({ label, name, value, handleCheck }) => {
  return (
    <div className="flex justify-start items-center gap-4 font-semibold text-base">
      <input
        type="checkbox"
        className="cursor-pointer w-4 h-4"
        name={name}
        value={value}
        onChange={(e) => handleCheck(name, e.target.checked)}
      />
      <span>{label}</span>
    </div>
  );
};

export default Chechbox;
