import React from "react";

const AccordianItem = ({
  title,
  body,
  currentActive,
  handleClick,
  id,
}) => {

  return (
    <div className="my-2" id={`accordian-item-${id}`}>
      <button
        onClick={() => handleClick(id)}
        className="bg-slate-500 cursor-pointer w-full rounded-md p-4 flex justify-between items-center border border-gray-500"
      >
        <span>{title}</span>
        <span>v</span>
      </button>
      {currentActive === id && (
        <div className="p-4 bg-gray-300 rounded-md border border-gray-500">
          <p>{body}</p>
        </div>
      )}
    </div>
  );
};

export default AccordianItem;
