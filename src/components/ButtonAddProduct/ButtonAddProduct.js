"use client";

import { DataContext } from "@/context/ShopContext";
import { useContext } from "react";

const ButtonAddProduct = ({ product }) => {
  const { addProduct } = useContext(DataContext);

  return (
    <button
      onClick={() => {
        addProduct(product);
      }}
      className="rounded-lg bg-slate-950 cursor-pointer text-white px-4 py-2 font-semibold shadow-md hover:shadow-lg hover:bg-slate-800 transition"
    >
      Add to Cart
    </button>
  );
};

export default ButtonAddProduct;
