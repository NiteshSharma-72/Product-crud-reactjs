import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import API from "./api";

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [prodRes, catRes] = await Promise.all([
        API.get("/products"),
        API.get("/products/categories")
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
    } catch (e) {
      setError(e);
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  
  const addProduct = async (payload) => {
    try {
      const res = await API.post("/products", payload);
      const serverId = res?.data?.id;
      const newProduct = { ...payload, id: serverId ?? Date.now() };
      setProducts((prev) => [newProduct, ...prev]);
      alert("Product Added Successfully ...!")
      return newProduct;
    } catch (e) {
      const newProduct = { ...payload, id: Date.now() };
      setProducts((prev) => [newProduct, ...prev]);
      console.warn("POST failed; added locally. Reason:", e?.message);
      return newProduct;
    }
  };

  
  const updateProduct = async (id, payload) => {
    try {
      await API.put(`/products/${id}`, payload);
    } finally {
      setProducts((prev) =>
        prev.map((p) => (p.id === Number(id) ? { ...p, ...payload } : p))
      );
      alert("Product Updated Successfully ....!")
    }
  };

  
  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
    } finally {
        alert("Are you sure , you want to Delete this product ...!")
      setProducts((prev) => prev.filter((p) => p.id !== Number(id)));
    }
  };

  return (
    <ProductsContext.Provider
      value={{ products, categories, loading, error, loadProducts, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used within a ProductsProvider");
  return ctx;
}
