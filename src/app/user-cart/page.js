"use client";
import { DataContext } from "@/context/ShopContext";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { useContext } from "react";

const UserCartItems = () => {
  const { userCart, removeAll, removeProduct, addProduct } =
    useContext(DataContext);

  if (userCart.length === 0) {
    return (
      <div className="text-center p-8 bg-slate-100 min-h-screen">
        <h2 className="mt-20 text-2xl font-bold text-slate-950">
          Shopping cart is empty
        </h2>
        <p className="mt-2 text-slate-600">
          There are no products in your shopping cart.
        </p>
      </div>
    );
  }
  return (
    <div className="p-8 px-10 mx-auto bg-slate-100 min-h-screen">
      <h1 className="mt-4 text-3xl font-bold text-slate-950">Shopping Cart</h1>

      <ScrollArea.Root className="h-[calc(100vh-250px)] rounded-lg border border-slate-200 bg-white mt-6">
        <div className="p-4">
          {userCart && userCart?.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border border-slate-200 rounded-xl p-4 mb-4 bg-white hover:shadow-md transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain rounded-lg bg-slate-100 p-2"
              />

              <div className="flex-1 ml-4">
                <h3 className="mb-2 font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="m-0 text-slate-600 text-sm">
                  Price: {item.price} $
                </p>
              </div>

              <div className="flex items-center gap-3 bg-slate-100 rounded-lg p-2">
                <button
                  onClick={() => removeProduct(item.id)}
                  className="bg-red-600 text-white border-none rounded-lg p-2 cursor-pointer hover:bg-red-700 transition font-bold w-8 h-8 flex items-center justify-center"
                >
                  −
                </button>

                <span className="mx-3 text-lg font-semibold text-slate-950">
                  {item.count}
                </span>

                <button
                  onClick={() => addProduct(item)}
                  className="bg-green-600 text-white border-none rounded-lg p-2 cursor-pointer hover:bg-green-700 transition font-bold w-8 h-8 flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
        <ScrollArea.Scrollbar orientation="vertical" className="bg-slate-200" />
      </ScrollArea.Root>

      <div className="text-right border-t border-slate-200 pt-4 mt-6">
        <button
          onClick={removeAll}
          className="bg-slate-950 text-white border-none rounded-lg px-6 py-3 cursor-pointer text-base font-semibold hover:bg-slate-800 transition"
        >
          Clear Shopping Cart
        </button>
      </div>
    </div>
  );
};

export default UserCartItems;
