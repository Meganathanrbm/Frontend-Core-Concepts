import React, { useEffect, useRef, useState } from "react";

const OTPContainer = (length = 4) => {
  const [otp, setOpt] = useState(Array().fill(""));
  const otpRef = useRef([]);
  const handleOTP = (val, pos) => {
    // check if its number
    if (isNaN(val)) return;
    let newOtp = [...otp];
    newOtp[pos] = val.substring(val.length - 1);
    setOpt(newOtp);
    // trigger handle otp funtion
    if (newOtp.join("").length === length) {
      console.log("OPT Successfull - ", newOtp.join(""));
    }
    // shift focus to next field
    if (val && pos < otp.length - 1 && otpRef.current[pos + 1]) {
      otpRef.current[pos + 1].focus();
    }
  };
  const handleClick = (i) => {
    // onclick move the curson to very end
    otpRef.current[i].setSelectionRange(1, 1);
  };
  const handleKeyDown = (e, i) => {
    // backspace remvoe the element and shfit focus to previous element
    if (e.key === "Backspace" && i > 0 && !otp[i] && otpRef.current[i - 1]) {
      otpRef.current[i - 1].focus();
    }
  };
  useEffect(() => {
    if (otpRef.current[0]) {
      otpRef.current[0].focus();
    }
  }, []);
  console.log(otp);
  return (
    <div className="p-4 flex-col justify-center mx-auto text-center items-center">
      <h2 className="mb-4 font-semibold">OTP Container </h2>
      <form action="" className="flex justify-center gap-2 mx-auto">
        {otp.map((item, i) => (
          <input
            key={i}
            type="text"
            value={item}
            onChange={(e) => handleOTP(e.target.value, i)}
            onClick={(e) => handleClick(i, e)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            ref={(el) => (otpRef.current[i] = el)}
            className="p-2 text-center rounded-md mt-2 h-[40px] w-[40px] border border-gray-500"
          />
        ))}
      </form>
    </div>
  );
};

export default OTPContainer;
