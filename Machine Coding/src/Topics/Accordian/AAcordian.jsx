import React, { createContext, useContext, useState } from "react";

// Create a context to store which group is open
const AccordianContext = createContext();

// Custom hook to use the context safely
const useAccordian = () => {
  const context = useContext(AccordianContext);
  if (!context) {
    throw new Error("useAccordian must be used inside an AccordianGroup");
  }
  return context;
};

// Main wrapper: stores the open state for the entire accordion
const AccordianGroup = ({ children }) => {
  const [openId, setOpenId] = useState(null); // single open group

  return (
    <AccordianContext.Provider value={{ openId, setOpenId }}>
      <div>{children}</div>
    </AccordianContext.Provider>
  );
};

export default AccordianGroup;

// Compound Subcomponents

// Each group represents a single accordion item
AccordianGroup.Group = ({ children, id }) => {
  return (
    <div className="my-2">
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { id })
      )}
      {/* {React.Children.map(children, (child) => console.log(child))} */}
    </div>
  );
};

// Title component: toggles open/close state for this group
AccordianGroup.Title = ({ children, id }) => {
  const { openId, setOpenId } = useAccordian();

  const handleClick = () => {
    setOpenId((prev) => (prev === id ? null : id)); // toggle
  };

  return (
    <button
      onClick={handleClick}
      className="bg-slate-500 cursor-pointer w-full rounded-md p-4 flex justify-between items-center border border-gray-500"
    >
      <span>{children}</span>
      <span>{openId === id ? "▲" : "▼"}</span>
    </button>
  );
};

// Description component: shows content only if this group is open
AccordianGroup.Description = ({ children, id }) => {
  const { openId } = useAccordian();
  return (
    openId === id && (
      <div className="p-4 bg-gray-300 rounded-md border border-gray-500">
        <p>{children}</p>
      </div>
    )
  );
};
