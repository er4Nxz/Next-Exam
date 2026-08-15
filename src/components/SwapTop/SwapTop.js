"use client";
import { useEffect, useState } from "react";
import { RiArrowUpSLine } from "react-icons/ri";

const SwapTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);   
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0 });

  return (
    <button
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollTop}
      className={`fixed right-4 bottom-4 md:right-8 md:bottom-8 z-50 transition-all duration-300 cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-lg shadow-lg text-white hover:scale-105 transform bg-[#343541]">
        <RiArrowUpSLine className="w-6 h-6 md:w-7 md:h-7" />
      </div>
    </button>
  );
};

export default SwapTop;
