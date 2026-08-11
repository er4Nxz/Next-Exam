"use client";

import { DataContext } from "@/context/ShopContext";
import { useContext } from "react";
import { FiShoppingCart } from "react-icons/fi";

const ButtonAddProduct = ({ product }) => {
  const { addProduct } = useContext(DataContext);

  return (
    <button
      onClick={() => addProduct(product)}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-[#E7F3FF] transition duration-200 hover:border-[#0C809E] hover:bg-[#0C809E]/10  hover:text-[#A4C8D9]/80 cursor-pointer"
    >
      <FiShoppingCart className="h-4 w-4" />
      Add to Cart
    </button>
  );
};

export default ButtonAddProduct;
