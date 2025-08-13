import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../ProductsContext";

export default function ProductList() {
  const { products, categories, loading, error, deleteProduct } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesSearch = s ? p.title.toLowerCase().includes(s) : true;
      const matchesCategory = category ? p.category === category : true;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  if (loading) return <div style={{ padding: 20 }}>Loading…</div>;
  if (error) return <div style={{ padding: 20, color: "crimson" }}>Failed to load products.</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>

      <div style={{ marginBottom: 20, display: "flex", gap: 8, justifyContent:"flex-end" }}>
        <input
          type="text"
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
     
      
        <div className="productCard-wrapper">
              {filtered.map((p) => (
            <div>
             <div className="productCard" key={p.id}>
                <div className="productImage">
                    <img src={p.image} alt="product-image" />
                </div>
               <h2>{p.title}</h2>
               <p><strong>Price : </strong>  ${p.price}</p>
               <p><strong>Category : </strong> {p.category}</p>
               <div className="productBtns">
                <Link to={`/edit/${p.id}`} style={{ marginRight: 8 }}> <button>Edit</button> </Link>
                <button onClick={() => deleteProduct(p.id)}>Delete</button>
              </div>
           </div>
            </div>
          ))}
          {!filtered.length && (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", padding: 20, color: "#666" }}>
                No products match your filters.
              </td>
            </tr>
          )}
        </div>
    </div>
  );
}
