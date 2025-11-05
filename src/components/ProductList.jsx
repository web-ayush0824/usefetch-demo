import React from "react";
import useFetch from "../hooks/useFetch";
import "./ProductList.css";

const ProductList = () => {
  const { data, loading, error } = useFetch("https://api.escuelajs.co/api/v1/products");

  if (loading) return <p className="loading">Loading products...</p>;
  if (error) return <p className="error">❌ {error}</p>;

  return (
    <div className="product-container">
      <h2>Product List</h2>
      <div className="product-grid">
        {data &&
          data.slice(0, 10).map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.images?.[0]} alt={product.title} />
              <h3>{product.title}</h3>
              <p>💰 ${product.price}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ProductList;
