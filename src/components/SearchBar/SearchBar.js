"use client";

import { useContext } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { DataContext } from "@/context/ShopContext";

const SearchBar = () => {
  const { searchTerm, setSearchTerm } = useContext(DataContext);

  return (
    <div className="relative w-full max-w-md">
      <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8AA9BE]" />

      <input
        type="text"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="w-full rounded-full border border-white/10 bg-[#0B1B2A]/80 py-2.5 pl-11 pr-11 text-sm text-[#EAF7FF] placeholder:text-[#8AA9BE] outline-none transition duration-200 focus:border-[#0C809E] focus:ring-2 focus:ring-[#0C809E]/30"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={() => setSearchTerm("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#B8D7E5] transition hover:bg-white/5 hover:text-white"
        >
          <FiX className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
