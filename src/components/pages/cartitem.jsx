// src/components/CartItem.jsx
import React, { useState } from "react";
import "../style/cartitem.css";

export default function CartItem({ product, onAddToCart = ()=>{}, onToggleWishlist = ()=>{}, isWishlisted=false }) {
  const [hovered, setHovered] = useState(false);
  const { id, name, price, images = [], sizes = [], colors = [], stock } = product;

  return (
    <div className="cart-card"
         onMouseEnter={() => setHovered(true)}
         onMouseLeave={() => setHovered(false)}>
      <button className={`wishlist-btn ${isWishlisted ? "active" : ""}`} onClick={(e)=>{ e.stopPropagation(); onToggleWishlist(product); }}>
        <i className={`${isWishlisted ? "fas" : "far"} fa-heart`} />
      </button>

      <div className="img-wrap">
        <img src={hovered && images[1] ? images[1] : (images[0] || "")} alt={name} className="product-img" />
      </div>

      <div className="card-body">
        <h3 className="title">{name}</h3>
        <div className="price">${Number(price).toFixed(2)}</div>

        <div className="meta">
          <div className="sizes">
            {sizes?.map(s => <span key={s} className="size">{s}</span>)}
          </div>
          <div className="colors">
            {colors?.map(c => <span key={c} className="color-dot" style={{ background: c }} />)}
          </div>
        </div>

        <button className="add-btn" disabled={stock === 0} onClick={() => onAddToCart(product)}>
          <i className="fas fa-shopping-bag"></i> Add to cart
        </button>
      </div>
    </div>
  );
}
