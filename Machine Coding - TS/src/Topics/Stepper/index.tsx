import { useEffect, useRef, useState } from "react";

const CHECKOUT_STEPS = [
  {
    step: 1,
    name: "Customer Info",
    Component: () => <div className="">Provide your context details.</div>,
  },
  {
    step: 2,
    name: "Shipping Info",
    Component: () => <div className="">Enter your Shipping Address.</div>,
  },
  {
    step: 3,
    name: "Payment",
    Component: () => <div className="">Complete your order payment</div>,
  },
  {
    step: 4,
    name: "Delivered",
    Component: () => <div className="">Your order has been delivered</div>,
  },
];

function Stepper() {
  const [currentSetp, setCurrentSetp] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const stepRef = useRef<(HTMLDivElement | null)[]>([]);
  const [margin, setMargin] = useState({
    marginLeft: 0,
    marginRight: 0,
  });
  const handleNextStep = () => {
    if (currentSetp >= CHECKOUT_STEPS.length) {
      setIsComplete(true);
      return;
    }
    setCurrentSetp((prev) => prev + 1);
  };

  useEffect(() => {
    setMargin({
      marginLeft: stepRef.current[0]?.offsetWidth ?? 0,
      marginRight: stepRef.current[CHECKOUT_STEPS.length - 1]?.offsetWidth ?? 0,
    });
  }, [stepRef]);
  return (
    <div className="p-8">
      <h2 className="font-semibold text-2xl mb-12">Checkout</h2>
      <div className="">
        {/* 1. Progress stepper */}
        <StepperProgressBar
          currentSetp={currentSetp}
          stepRef={stepRef}
          isComplete={isComplete}
          margin={margin}
        />
        {/* 2. component */}
        <div className="my-12 mx-auto text-center font-bold">
          {CHECKOUT_STEPS[currentSetp - 1].Component()}
        </div>
        {/* 3. Next button */}
        <button
          disabled={isComplete}
          onClick={handleNextStep}
          className="cursor-pointer py-2 px-8 rounded-md bg-gray-300  text-center"
        >
          {currentSetp <= CHECKOUT_STEPS.length && !isComplete
            ? "Next"
            : "Completed"}
        </button>
      </div>
    </div>
  );
}

export default Stepper;

interface Margin {
  marginLeft: number;
  marginRight: number;
}

type Props = {
  currentSetp: number;
  stepRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
  isComplete: boolean;
  margin: Margin;
};
const StepperProgressBar = ({
  currentSetp,
  stepRef,
  isComplete,
  margin,
}: Props) => {
  const calculateProgressBarWidth = () => {
    const width = ((currentSetp - 1) / (CHECKOUT_STEPS.length - 1)) * 100;
    return width;
  };
  return (
    <div className="flex w-full relative items-center justify-between">
      {CHECKOUT_STEPS.map((step, i) => (
        <div
          ref={(el: HTMLDivElement) => {
            stepRef.current[i] = el;
          }}
          key={step.step}
          className="flex relative z-1 flex-col justify-center items-center"
        >
          <div
            className={`${
              currentSetp > step.step || isComplete
                ? "bg-green-500 text-white"
                : currentSetp == step.step
                ? "text-white bg-blue-500"
                : "bg-gray-300 text-black"
            } h-14 w-14 text-lg mb-2 text-center flex justify-center items-center font-semibold   rounded-full`}
          >
            {currentSetp <= step.step && !isComplete ? (
              step.step
            ) : (
              <span>&#10003;</span>
            )}
          </div>
          <div className="font-semibold text-lg">{step.name}</div>
        </div>
      ))}
      <div
        style={{
          width: `calc(100% - ${margin.marginLeft / 2}px - ${
            margin.marginRight / 2
          }px)`,
          marginLeft: margin.marginLeft / 2,
          marginRight: margin.marginRight / 2,
        }}
        className={`h-2 left-auto  right-auto  top-7 mx-auto bg-gray-300 absolute`}
      >
        <div
          style={{ width: `${calculateProgressBarWidth()}%` }}
          className={`h-full transition-all ease-in bg-green-500`}
        ></div>
      </div>
    </div>
  );
};
