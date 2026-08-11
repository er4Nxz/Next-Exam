"use client";
import { DataContext } from "@/context/ShopContext";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { useContext } from "react";
import { FiMinus, FiPlus, FiTrash2, FiShoppingCart } from "react-icons/fi";

const UserCartItems = () => {
  const { userCart, removeAll, removeProduct, addProduct } =
    useContext(DataContext);

  if (userCart.length === 0) {
    return (
      <main className="min-h-screen bg-[#07121d] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-lg border border-white/10 bg-[#07131d]/90 p-10 text-center shadow-sm shadow-black/40 backdrop-blur-xl">
          <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-lg bg-[#081e2c]/80">
            <FiShoppingCart className="h-8 w-8 text-[#9fb3c6]" />
          </div>
          <h2 className="text-3xl text-white">Shopping cart is empty</h2>
          <p className="mt-4 text-[#B3C7D9]">
            There are no products in your shopping cart.
          </p>
        </div>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-[#07121d] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-lg border border-white/10 bg-[#07131d]/90 p-8 shadow-sm shadow-black/40 backdrop-blur-xl">
        <h1 className="text-3xl text-white flex items-center gap-3">
          <FiShoppingCart className="h-6 w-6 text-[#9fb3c6]" />
          Shopping Cart
        </h1>

        <ScrollArea.Root className="mt-6 overflow-hidden rounded-lg border border-white/10 bg-[#071a27]/90">
          <div className="p-4">
            {userCart &&
              userCart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 border border-white/10 rounded-lg bg-[#081925]/95 p-4 mb-4 transition hover:shadow-[0_16px_40px_-28px_rgba(12,128,158,0.25)] md:flex-row md:items-center md:justify-between"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full rounded-lg bg-[#0b2432] p-4 object-contain md:w-28 md:h-28"
                  />

                  <div className="flex-1 md:ml-4">
                    <h3 className="text-white">{item.title}</h3>
                    <p className="mt-2 text-[#B7C9D5] text-sm">
                      Price: {item.price} $
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-lg bg-[#081e2c]/90 p-3 md:w-auto">
                    <button
                      onClick={() => removeProduct(item.id)}
                      aria-label="Decrease"
                      className="cursor-pointer rounded-lg border border-white/10 bg-white/5 p-2 text-sm text-[#E7F3FF] transition hover:bg-[#ff5b5b]/10"
                    >
                      <FiMinus className="h-4 w-4" />
                    </button>

                    <span className="text-lg text-white">{item.count}</span>

                    <button
                      onClick={() => addProduct(item)}
                      aria-label="Increase"
                      className="cursor-pointer rounded-lg border border-white/10 bg-white/5 p-2 text-sm text-[#E7F3FF] transition hover:bg-[#5fbf8f]/10"
                    >
                      <FiPlus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
          <ScrollArea.Scrollbar
            orientation="vertical"
            className="rounded-lg bg-white/20"
          />
        </ScrollArea.Root>

        <div className="mt-6 text-right border-t border-white/10 pt-4">
          <button
            onClick={removeAll}
            className="cursor-pointer rounded-lg inline-flex items-center gap-2 border border-white/10 bg-white/5 px-4 py-3 text-base text-[#E7F3FF] transition hover:border-[#0C809E] hover:bg-[#0C809E]/10"
          >
            <FiTrash2 className="h-5 w-5 text-[#f78a8a]" />
            Clear Shopping Cart
          </button>
        </div>
      </div>
    </main>
  );
};

export default UserCartItems;
