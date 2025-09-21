import React, { useState } from "react";
import Chechbox from "./component/Chechbox";
import { generatePassword } from "./utils/generatorFn";

const PasswordGenerator = () => {
  const [types, setTypes] = useState({
    uppercase: false,
    lowercase: false,
    numbers: false,
    symbols: false,
  });
  const [range, setRange] = useState(1);
  const [password, setPassword] = useState({ password: null, strength: null });
  const handleCheck = (name, value) => {
    setTypes((prev) => ({ ...prev, [name]: value }));
  };
  const handleGeneratePassword = () => {
    if (
      !types.lowercase &&
      !types.uppercase &&
      !types.numbers &&
      !types.symbols
    )
      return alert("Please select any type");

    const { password, strength } = generatePassword(types, range);
    setPassword((prev) => ({
      ...prev,
      password: password,
      strength: strength,
    }));
  };
  return (
    <section className="p-4 flex justify-center items-center bg-gray-300 h-screen">
      {/* container */}
      <div className="bg-[#282831] text-white p-6 w-xl">
        {password.password && (
          <div className="flex justify-between font-semibold mb-6">
            <span className="text-lg">{password.password}</span>
            <button
              onClick={() => navigator.clipboard.writeText(password.password)}
              className="text-xs hover:bg-[#2D9696]/80 inline px-2 py-2 bg-[#2D9696] cursor-pointer rounded-md"
            >
              COPY
            </button>
          </div>
        )}
        <div className="flex justify-between mb-6 font-semibold text-lg">
          <span className="">Charecter Length</span>
          <span>{range}</span>
        </div>
        <input
          type="range"
          value={range}
          onChange={(e) => setRange(e.target.value)}
          min={1}
          max={32}
          className="w-full cursor-pointer mb-6"
        />
        <div className="grid grid-cols-2 gap-6 mb-6 grid-rows-2">
          <Chechbox
            label="Include Uppercase Letters"
            name="uppercase"
            value={types.uppercase}
            handleCheck={handleCheck}
          />
          <Chechbox
            label="Include Lowercase Letters"
            name="lowercase"
            value={types.lowercase}
            handleCheck={handleCheck}
          />
          <Chechbox
            label="Include Numbers"
            name="numbers"
            value={types.numbers}
            handleCheck={handleCheck}
          />
          <Chechbox
            label="Include Symbols"
            name="symbols"
            value={types.symbols}
            handleCheck={handleCheck}
          />
        </div>
        {password.strength && (
          <div className="flex mb-2 justify-between">
            <span className="">Strength:</span>
            <span className="font-semibold">{password.strength}</span>
          </div>
        )}
        <button
          onClick={handleGeneratePassword}
          className=" font-semibold hover:bg-[#2D9696]/80 bg-[#2D9696] cursor-pointer text-lg py-4  w-full rounded-sm"
        >
          GENERATE PASSWORD
        </button>
      </div>
    </section>
  );
};

export default PasswordGenerator;
