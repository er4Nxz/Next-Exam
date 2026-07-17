"use client";
import { DataContext } from "@/context/ShopContext";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext } from "react";

const Header = () => {
  const pathname = usePathname();

  const { userCart } = useContext(DataContext);
  return (
    <div className="border-b border-slate-200 bg-white shadow-sm p-4">
      <NavigationMenu.Root className="w-full px-10">
        <NavigationMenu.List className="flex justify-center items-center gap-x-8">
          <NavigationMenu.Item>
            <NavigationMenu.Link asChild>
              <Link
                href={"/"}
                className={
                  pathname === "/"
                    ? "font-semibold text-slate-950"
                    : "text-slate-600 hover:text-slate-950 transition"
                }
              >
                Products
              </Link>
            </NavigationMenu.Link>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link asChild>
              <Link
                href={"/add-product"}
                className={
                  pathname === "/add-product"
                    ? "font-semibold text-slate-950"
                    : "text-slate-600 hover:text-slate-950 transition"
                }
              >
                Add Product
              </Link>
            </NavigationMenu.Link>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link asChild>
              <Link
                href="/user-cart"
                className="relative mx-4 text-slate-600 no-underline hover:text-slate-950 transition"
              >
                🛒{" "}
                {userCart.length > 0 && (
                  <span className="ml-1 text-xs font-bold text-red-600">
                    ({userCart.length})
                  </span>
                )}
              </Link>
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
    </div>
  );
};

export default Header;
