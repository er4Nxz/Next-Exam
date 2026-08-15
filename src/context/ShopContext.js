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
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const getUserCart = async () => {
    let response = await fetch("http://localhost:3001/userCart");
    let json = await response.json();
    setUserCart(json);
  };

  const getProducts = async () => {
    let response = await fetch("http://localhost:3001/products");
    let json = await response.json();
    setProducts(json || []);
    setFilteredProducts(json || []);
    setCategories([
      "all",
      ...json
        .map((item) => item.category)
        .filter((category, index, array) => array.indexOf(category) === index),
    ]);
  };

  useEffect(() => {
    getUserCart();
    getProducts();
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

  useEffect(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const byCategory =
      selectedCategory === "all"
        ? products
        : products.filter((item) => item.category === selectedCategory);

    const bySearch = !normalizedSearch.length
      ? byCategory
      : byCategory.filter((item) => {
          const title = item.title?.toLowerCase() || "";

          return title.includes(normalizedSearch);
        });

    setFilteredProducts(bySearch);
  }, [products, selectedCategory, searchTerm]);

  return (
    <>
      <DataContext.Provider
        value={{
          userCart,
          addProduct,
          removeProduct,
          removeAll,
          filteredProducts,
          categories,
          selectedCategory,
          setSelectedCategory,
          searchTerm,
          setSearchTerm,
        }}
      >
        {children}
      </DataContext.Provider>
    </>
  );
};

export default ShopContext;
