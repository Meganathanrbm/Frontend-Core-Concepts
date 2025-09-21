import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Pages from "./ProductCard";
import PageWrap from "./PageWrap";

const Navigation = () => {

  return (
    <div className="">
      <BrowserRouter>
        <Routes>
          <Route path="products" element={<PageWrap  />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default Navigation;
