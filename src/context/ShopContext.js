"use client";
import {
  addToCart,
  removeAllAction,
  removeProductAction,
} from "@/action/cartActions";
import { createContext, useEffect, useState } from "react";
export const DataContext = createContext({});

const ShopContext = ({ children }) => {
  const [userCart, setUserCart] = useState([]);

  const getUserCart = async () => {
    let response = await fetch("http://localhost:3001/userCart");
    let json = await response.json();
    setUserCart(json);
  };

  useEffect(() => {
    getUserCart();
  }, []);

  const addProduct = async (product) => {
    await addToCart(product);
    await getUserCart();
  };

  const removeProduct = async (id) => {
    await removeProductAction(id);
    await getUserCart();
  };

  const removeAll = async () => {
    await removeAllAction();
    await getUserCart();
  };
  return (
    <>
      <DataContext.Provider
        value={{ userCart, addProduct, removeProduct, removeAll }}
      >
        {children}
      </DataContext.Provider>
    </>
  );
};

export default ShopContext;
