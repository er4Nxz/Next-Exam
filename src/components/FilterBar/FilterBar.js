"use client";

import { useContext } from "react";
import { DataContext } from "@/context/ShopContext";

const FilterBar = () => {
  const { categories, selectedCategory, setSelectedCategory } =
    useContext(DataContext);

  return (
    <div className="w-full px-4 py-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-5 overflow-x-auto rounded-lg border border-white/10 bg-transparent px-3 py-2 ">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`text-sm tracking-[2px] cursor-pointer border-b border-transparent px-4 py-2 text-[#D4E6F2] transition duration-200 ease-in-out hover:border-[#0C809E] hover:text-white ${
              selectedCategory === category ? "border-[#0C809E] text-white" : ""
            }`}
          >
            {category === "all" ? "All" : category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
