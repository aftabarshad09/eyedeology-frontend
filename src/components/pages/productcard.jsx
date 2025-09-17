// src/components/ProductCard.jsx
import React from "react";
import { useShop } from "../pages/shopcontext";
import "../style/productcard.css";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop?.() || {};
  const {
    id,
    name,
    price,
    special_price,
    image_url,
    colors = [],
    sizes = [],
  } = product;

  const wished = isInWishlist ? isInWishlist(id) : false;

  // Always show white background main image
  const mainImage = image_url || "https://via.placeholder.com/600";

  return (
    <div className="card">
      {/* Wishlist Button */}
      <button
        className={`wishlist-btn ${wished ? "active" : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist && toggleWishlist(product);
        }}
      >
        <i className={`${wished ? "fas" : "far"} fa-heart`} />
      </button>

      {/* Product Image */}
      <div className="img-wrap">
        <img className="product-img" src={mainImage} alt={name} />
      </div>

      {/* Card Body */}
      <div className="card-body">
        <h3 className="title">{name}</h3>

        {/* Price with optional special price */}
        <div className="price">
          {special_price ? (
            <>
              <span className="old-price">${Number(price).toFixed(2)}</span>
              <span className="special-price">
                ${Number(special_price).toFixed(2)}
              </span>
            </>
          ) : (
            <span className="normal-price">${Number(price).toFixed(2)}</span>
          )}
        </div>

        {/* ✅ Sizes (show first 4 only) */}
        {sizes && sizes.length > 0 && (
          <div className="sizes">
            <span className="label">Sizes:</span>
            <div className="size-list">
              {sizes.slice(0, 4).map((s, idx) => (
                <span key={idx} className="size">
                  {s}
                </span>
              ))}
              {sizes.length > 4 && (
                <span className="more">+{sizes.length - 4}</span>
              )}
            </div>
          </div>
        )}

        {/* ✅ Colors (show as dots, max 5) */}
        {colors && colors.length > 0 && (
          <div className="colors">
            <span className="label">Colors:</span>
            <div className="color-list">
              {colors.slice(0, 5).map((c, idx) => (
                <span
                  key={idx}
                  className="color-dot"
                  style={{ backgroundColor: c }}
                  title={c}
                />
              ))}
              {colors.length > 5 && (
                <span className="more">+{colors.length - 5}</span>
              )}
            </div>
          </div>
        )}

        {/* Add to Cart */}
        <div className="actions">
          <button
            className="add-btn"
            onClick={(e) => {
              e.stopPropagation();
              addToCart && addToCart(product, 1);
            }}
          >
            <i className="fas fa-shopping-bag" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
