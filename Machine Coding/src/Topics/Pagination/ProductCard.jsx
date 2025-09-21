import React from "react";

const ProductCard = ({product}) => {
  return (
    <div className="p-4 text-center flex flex-col items-center justify-between w-[300px] h-[400px] bg-gray-300 rounded-md">
      <h2 className="font-bold text-lg">{product.title}</h2>
      <img
        className="w-32 h-32 rounded-md"
        src={product.thumbnail}
        alt={product.title}
      />
      <p>{product.description}</p>
    </div>
  );
};

export default ProductCard;
