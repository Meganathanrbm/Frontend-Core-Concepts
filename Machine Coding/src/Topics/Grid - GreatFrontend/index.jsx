import React, { useEffect, useState } from "react";
import Cell from "./Grid";

// 1. create a layout
// 2. first start implemnting the filling grid on click
// 3. then use interval to remove once the it reach max
// 4. Naming convention - SRP - Commenting

const config = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];

const GridPattle = () => {
  const [activate, setActivate] = useState([]);
  const [isReversing, setIsReverse] = useState(false);
  const totalCells = React.useMemo(
    () => config.flat(1).filter((item) => item === 1).length,
    []
  );
  const handleClick = (value) => {
    if (!isReversing) {
      if (activate.includes(value)) return;
      setActivate((prev) => [...prev, value]);
      if (activate.length >= totalCells - 1) {
        reverseCellFill();
      }
    }
  };

  function reverseCellFill() {
    setIsReverse(true);
    let interval;
    interval = setInterval(() => {
      setActivate((prevArr) => {
        if (prevArr.length === 0) {
          clearInterval(interval);
          setIsReverse(false);
        }
        // create a shallow copyu of the array to mutate it
        let curr = prevArr.slice();
        curr.pop();
        return curr;
      });
    }, 300);
  }

  return (
    <div className="m-auto flex flex-col justify-center items-center p-10">
      <h2 className="font-semibold text-lg mb-8">Grid</h2>
      <div className="grid border p-4 gap-4 border-black grid-cols-3">
        {config.flat(1).map((item, i) => (
          <Cell
            filled={activate.includes(i)}
            handleClick={handleClick}
            key={i}
            label={`label-${i}`}
            value={i}
            item={item}
          />
        ))}
      </div>
    </div>
  );
};

export default GridPattle;

// Build a 3x3 grid of light cells (omitting the center
// cell) where you can click on the cells to activate
// them, turning them green. When all the cells have
// been activated, they will be deactivated one by one
// in the reverse order they were activated with a
// 300ms interval in between.
