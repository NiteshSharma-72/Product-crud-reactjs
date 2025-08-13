import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ProductsProvider } from "./ProductsContext";
import ProductList from "./pages/ProductList";
import ProductForm from "./pages/ProductForm";
import './App.css';

export default function App() {
  return (
    
    <Router>
      <nav style={{ padding: 10, background: "#f2f2f2" }}>
        <Link to="/" style={{ marginRight: 12 }}> <button>Products</button> </Link>
        <Link to="/add"> <button>Add Product</button> </Link>
      </nav>
      <div className="container">
      <ProductsProvider>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/add" element={<ProductForm />} />
          <Route path="/edit/:id" element={<ProductForm />} />
        </Routes>
      </ProductsProvider>
      </div>
    </Router>
    
  );
}
