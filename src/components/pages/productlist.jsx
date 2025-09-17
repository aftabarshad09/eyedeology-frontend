// src/components/ProductList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./productcard";
import "../style/productcard.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/v1/products/?page=1&size=15")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        console.log("API data:", data);

        const productsArray = Array.isArray(data.items) ? data.items : [];

        const normalized = productsArray.map((p) => ({
          ...p,
          price: Number(p.price),
          image_url:
            p.image_url ||
            "https://via.placeholder.com/600/FFFFFF?text=No+Image",
          colors: p.colors || [],
          sizes: p.sizes || [],
        }));

        setProducts(normalized);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="product-grid">
      {products.length > 0 ? (
        products.map((p) => (
          <div
            key={p.id}
            onClick={() => navigate(`/product/${p.id}`)}
            style={{ cursor: "pointer" }}
          >
            <ProductCard product={p} />
          </div>
        ))
      ) : (
        <p>No products data available</p>
      )}
    </div>
  );
};

export default ProductList;
