import React from "react";
import { Link, useLocation } from "react-router-dom";

const BreadCrumbs = () => {
  const { pathname } = useLocation();
  const paths = pathname.split("/").filter((x) => x);
  let breadcrumbPath = "";
  return (
    <div>
      <span className="underline font-medium mr-1">
        <Link to={"/"}>Home</Link>
      </span>
      /
      <span className="">
        {paths.map((path, i) => {
          breadcrumbPath += `/${path}`;
          return i == paths.length - 1 ? (
            <span key={breadcrumbPath} className="text-gray-500">
              {path}
            </span>
          ) : (
            <span key={breadcrumbPath}>
              <Link className="underline font-medium mr-1" to={breadcrumbPath}>
                {path}
              </Link>{" "}
              /
            </span>
          );
        })}
      </span>
    </div>
  );
};

export default BreadCrumbs;
