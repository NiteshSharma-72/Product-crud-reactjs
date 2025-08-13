import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../ProductsContext";
import API from "../api";

const emptyForm = {
  title: "",
  price: "",
  description: "",
  category: "",
  image: ""
};

export default function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { products, addProduct, updateProduct, categories } = useProducts();

  const existing = useMemo(
    () => (isEdit ? products.find((p) => p.id === Number(id)) : null),
    [isEdit, products, id]
  );

  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit && !existing);

 
  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (isEdit) {
        if (existing) {
          setFormData(pickFields(existing));
          setLoading(false);
        } else {
          try {
            const res = await API.get(`/products/${id}`);
            if (!cancelled) {
              setFormData(pickFields(res.data));
            }
          } catch (e) {
            console.error(e);
          } finally {
            if (!cancelled) setLoading(false);
          }
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, [isEdit, id, existing]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: name === "price" ? value.replace(/[^\d.]/g, "") : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      price: Number(parseFloat(formData.price).toFixed(2))
    };

    if (!payload.title || !payload.description || !payload.category || isNaN(payload.price)) {
      alert("Please fill all required fields correctly.");
      return;
    }

    if (isEdit) {
      await updateProduct(id, payload); 
    } else {
      await addProduct(payload);        
    }
    navigate("/");
  };

  if (loading) return <div style={{ padding: 20 }}>Loading…</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{isEdit ? "Edit Product" : "Add Product"}</h2>

      <form onSubmit={onSubmit} className="productForm" style={{ display: "grid", gap: 10, maxWidth: 700 }}>
        <label>
          Title*
          <input name="title" value={formData.title} onChange={onChange} placeholder="Enter here..." required />
        </label>

        <label>
          Price* (USD)
          <input name="price" type="number" step="0.01" value={formData.price} placeholder="Enter here..." onChange={onChange} required />
        </label>

        <label>
          Description*
          <textarea name="description" value={formData.description} placeholder="Enter here..." onChange={onChange} required />
        </label>

        <label>
          Category*
          <select name="category" value={formData.category} onChange={onChange} required>
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Image URL
          <input name="image" value={formData.image} onChange={onChange} placeholder="https://…" />
        </label>

        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" className="formBtn">{isEdit ? "Update" : "Add"}</button>
          <button type="button" className="formBtn" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

function pickFields(p) {
  return {
    title: p.title ?? "",
    price: p.price ?? "",
    description: p.description ?? "",
    category: p.category ?? "",
    image: p.image ?? ""
  };
}
