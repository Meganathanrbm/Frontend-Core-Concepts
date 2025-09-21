import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import BreadCrumbs from "./BreadCrumbs";

const Ecommerce = () => {
  return (
    <div className="p-4">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<Item />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default Ecommerce;

const Home = () => {
  const [trendingProducts, setTrendingProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setTrendingProducts(data.products.slice(0, 8));
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="flex justify-center items-center">
      <div className="text-center">
        <h1 className="font-semibold text-4xl">Home</h1>
        <h2 className="font-semibold text-2xl my-6">Treanding Products</h2>

        <div className="flex w-full mb-8 justify-center items-center h-full gap-6 flex-wrap">
          {trendingProducts?.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-gray-300 w-[250px] flex flex-col  items-center justify-center rounded-md m-4"
            >
              <img
                className="w-auto h-[150px] object-center object-cover"
                src={item.thumbnail}
                alt={item.title}
              />
              <p>{item.title}</p>
            </div>
          ))}
        </div>

        <Link
          className="py-2 px-6 bg-blue-500 rounded-md cursor-pointer mt-8 m-auto my-8"
          to="/products"
        >
          All products
        </Link>
      </div>
    </div>
  );
};

const Products = () => {
  const [allProducts, setAllProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setAllProducts(data.products);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div className="flex justify-center items-center">
      <div className="text-center">
        <h1 className="font-semibold text-4xl">Products</h1>
        <h2 className="font-semibold text-2xl my-6">All Products</h2>
        <BreadCrumbs />
        <div className="flex w-full mb-8 justify-center items-center h-full gap-6 flex-wrap">
          {allProducts?.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-gray-300 w-[250px] flex flex-col  items-center justify-center rounded-md m-4"
            >
              <img
                className="w-auto h-[150px] object-center object-cover"
                src={item.thumbnail}
                alt={item.title}
              />
              <p>{item.title}</p>
              <Link
                className="py-2 px-6 bg-blue-500 rounded-md cursor-pointer mt-8 m-auto my-8"
                to={`/products/${item.id}`}
              >
                View Product
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
const Item = () => {
  const [productDetails, setProductDetails] = useState();
  const { id } = useParams();
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProductDetails(data));
  }, []);

  return (
    <div className="flex justify-center items-center">
      <div className="text-center">
        <h1 className="font-semibold text-4xl">Product</h1>
        <h2 className="font-semibold text-2xl my-6">Product Details</h2>
        <BreadCrumbs />
        <div className="flex w-full mb-8 justify-center items-center h-full gap-6 flex-wrap">
          <div className="p-4 bg-gray-300 flex flex-col  items-center justify-center rounded-md m-4">
            <img
              className="w-auto h-[250px] object-center object-cover"
              src={productDetails?.thumbnail}
              alt={productDetails?.title}
            />
            <p className="font-semibold my-4">{productDetails?.title}</p>
            <p>{productDetails?.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
