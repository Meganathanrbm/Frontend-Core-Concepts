import React, { useEffect, useState } from "react";

const EmiCalculator = () => {
  const [formData, setFormData] = useState({
    asset: 0,
    interestRate: 10,
    processingFee: 1,
  });
  const [tenure, setTenure] = useState(12);
  const [emi, setEmi] = useState(0);
  const [downPayment, setDownPayment] = useState(0);

  function calculateEMI() {
    const dp = formData.asset * (formData.downPayment / 100);
    const loan = formData.asset - dp;
    const fee = loan * (formData.processingFee / 100);
    const totalDp = dp + fee;
    //  [P x R x (1+R)^N]/[(1+R)^N-1]
    const emi = loan * formData.in
    setEmi(emi);
  }
  useEffect(() => {
    calculateEMI();
  }, [formData]);

  return (
    <section className="p-10">
      <h2>EMI Calculator</h2>
      <div action="" className="max-w-6xl">
        {/* Total cost of Asset */}
        <div className="my-2 flex flex-col gap-4 ">
          <label
            className="font-semibold text-black "
            htmlFor="total cost of asset"
          >
            Total Cost of Asset
          </label>
          <input
            className="p-2 border border-black"
            name="totalCostOfAsset"
            type="number"
            value={formData.asset}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, asset: e.target.value }))
            }
          />
        </div>
        {/* Intrest rate */}
        <div className="my-2 flex flex-col gap-4 ">
          <label
            className="font-semibold text-black "
            htmlFor="Intrest Rate (in %)"
          >
            Intrest Rate (in %)
          </label>
          <input
            value={formData.interestRate}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                interestRate: e.target.value,
              }))
            }
            name="intrestRate"
            className="p-2 border border-black"
            type="number"
          />
        </div>
        {/* Processing fee */}
        <div className="my-2 flex flex-col gap-4 ">
          <label
            className="font-semibold text-black "
            htmlFor="  Processing fee (in %)"
          >
            Processing fee (in %)
          </label>
          <input
            name="intrestRate"
            className="p-2 border border-black"
            type="number"
            value={formData.processingFee}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                processingFee: e.target.value,
              }))
            }
          />
        </div>
        <p className="font-semibold my-2 mt-8 text-lg">Down Payment</p>
        <div className="my-2 flex flex-col gap-4 ">
          <label
            className="font-semibold text-black "
            htmlFor="Total Down Payment"
          >
            Total Down Payment - ₹
            {(formData.asset * downPayment) / 100 +
              ((formData.asset - (formData.asset * downPayment) / 100) *
                formData.processingFee) /
                100}
          </label>
          <input
            name="intrestRate"
            className=" border  cursor-pointer"
            type="range"
            value={downPayment}
            onChange={(e) => setDownPayment(e.target.value)}
            min={0}
            max={100}
          />
          <div className="flex justify-between">
            <span>0%</span>
            <span>₹{(formData.asset * downPayment) / 100}</span>
            <span>100%</span>
          </div>
        </div>
        <p className="font-semibold my-4 text-lg">Loan per Month</p>
        <div className="my-2 flex flex-col gap-4 ">
          <label
            className="font-semibold text-black "
            htmlFor="Total Loan Amount"
          >
            Total Loan Amount - ₹{emi}
          </label>
          <input
            value={emi}
            onChange={(e) => setEmi(e.target.value)}
            name="intrestRate"
            className="border cursor-pointer"
            type="range"
            min={0}
            max={100} // dynamic
          />
          <span>₹{emi}</span>
        </div>
        <p className="font-semibold text-lg my-4">Tenure</p>
        <div className="flex gap-8 items-center justify-between">
          {[
            { value: 12, id: 1 },
            { id: 2, value: 24 },
            { id: 3, value: 36 },
            { id: 4, value: 48 },
            { id: 5, value: 60 },
          ].map((item) => (
            <button
              onClick={() => setTenure(item.value)}
              className={`px-6 py-2 w-full cursor-pointer text-center ${
                item.value == tenure ? "bg-blue-500" : "bg-gray-300"
              }  rounded-full`}
              key={item.id}
            >
              {item.value}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmiCalculator;
