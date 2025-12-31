// src/context/ProductContext.jsx
import { createContext, useState, useEffect } from "react";
import productsData from "../assets/all_product";

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  // Load products from localStorage if available, otherwise use productsData
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : productsData;
  });

  // Save products to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (newProduct) => {
    setProducts((prev) => [...prev, { id: Date.now(), ...newProduct }]);
  };

  const editProduct = (id, updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p))
    );
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, editProduct }}>
      {children}
    </ProductContext.Provider>
  );
}
