"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, useState } from "react";
import { DataContext } from "@/context/ShopContext";
import SearchBar from "@/components/SearchBar/SearchBar";

const Header = () => {
  const pathname = usePathname();
  const { userCart } = useContext(DataContext);

  const menuItems = [
    { href: "/", label: "Products" },
    { href: "/add-product", label: "Add Product" },
    {
      href: "/user-cart",
      label: `Cart${userCart.length > 0 ? ` (${userCart.length})` : ""}`,
    },
    { href: "/auth", label: "Login / Register" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07131d]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Link
            href="/"
            className="shrink-0 text-sm uppercase tracking-[0.3em] text-[#D7E9FF]/75 transition hover:text-white"
          >
            brand
          </Link>
          <div className="w-full max-w-md min-w-0 flex-1">
            <SearchBar />
          </div>
        </div>

        <nav className="hidden md:flex w-auto flex-wrap items-center justify-center gap-2 overflow-x-auto pb-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`inline-flex items-center border-b-2 border-transparent px-3 py-2 text-sm font-normal tracking-[0.18em] text-[#B8D7E5]/85 transition duration-200 ease-in-out hover:border-[#0C809E] hover:text-white ${
                pathname === item.href ? "border-[#0C809E] text-white" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <MobileMenu menuItems={menuItems} pathname={pathname} />
      </div>
    </header>
  );
};

const MobileMenu = ({ menuItems, pathname }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        className="inline-flex items-center justify-center rounded-md p-2 text-[#B8D7E5]/90 hover:bg-white/5"
      >
        {open ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      <div
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full z-40 bg-[#07131d]/95 border-b border-white/5 py-3`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-3">
            <SearchBar />
          </div>
          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded px-3 py-2 text-sm font-medium tracking-[0.18em] text-[#B8D7E5]/85 hover:bg-white/3 hover:text-white ${
                  pathname === item.href ? "bg-white/5 text-white" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Header;
