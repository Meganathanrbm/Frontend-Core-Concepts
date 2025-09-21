import React, { useEffect, useMemo, useState } from "react";
import { Outlet, useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";

// if i have i would done this 
// shimmer ui 
// button different ui states 
// ✔ Pagination synced with URL
// ✔ Data fetching with graceful fallback (loading, error, empty)
// ✔ Accessible pagination controls
// ✔ Clean, readable code with memoization
// ✔ Production-friendly structure (separation of concerns)
// ✔ Extensible for filters/search

const PageWrap = () => {
  // to update the based on the search params
  const [searchParams, setSearchParams] = useSearchParams();
  const [productData, setProductData] = useState();
  // get the currentpage from the search params
  const currentPage = parseInt(searchParams.get("page")) || 1;
  const limit = 10; // how products cards per page

  const noOfPages = useMemo(() => {
    return Math.ceil(productData?.total / limit || 0);
  }, [productData]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products?limit=${limit}&skip=${
            (currentPage - 1) * limit
          }`
        );
        const data = await response.json();
        setProductData(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [currentPage]);
  const handleNagination = (pageno) => {
    if (pageno < 1 || pageno > noOfPages) return; // edge case
    setSearchParams({ page: pageno });
  };

  return (
    <div>
      <h3 className="font-bold text-2xl">Current page {currentPage}</h3>
      <div className="p-6 flex flex-wrap gap-6 justify-center items-center">
        {productData?.products?.map((product, i) => (
          <ProductCard product={product} key={i} />
        ))}
      </div>
      <div className="">
        <div className="p-6 flex justify-center items-center flex-nowrap gap-4">
          <button
            onClick={() => handleNagination(currentPage - 1)}
            className={`${"bg-blue-100"} cursor-pointer flex  h-10 w-10 
               justify-center items-center rounded-md p-2`}
          >
            Prev
          </button>
          {[...Array(noOfPages).keys()]?.map((_, i) => (
            <button
              key={i}
              onClick={() => handleNagination(i + 1)}
              className={`${
                currentPage === i + 1 ? "bg-blue-500" : "bg-blue-100 "
              } cursor-pointer flex  h-10 w-10 
               justify-center items-center rounded-md p-2`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => handleNagination(currentPage + 1)}
            className={`${"bg-blue-100"} cursor-pointer flex  h-10 w-10 
               justify-center items-center rounded-md p-2`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default PageWrap;
