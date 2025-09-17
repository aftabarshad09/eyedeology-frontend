// src/components/WishlistPanel.jsx
import React from "react";
import { useShop } from "../pages/shopcontext";
import "../style/panel.css";

export default function WishlistPanel() {
  const { 
    isWishlistOpen, 
    closeWishlist, 
    wishlist, 
    removeFromWishlist, 
    moveWishlistToCart 
  } = useShop();

  // Safe price formatter
  const formatPrice = (value) => {
    const num = Number(value);
    return isNaN(num) ? "$0.00" : `$${num.toFixed(2)}`;
  };

  return (
    <div className={`overlay ${isWishlistOpen ? "show" : ""}`} onClick={closeWishlist}>
      <div className="panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <h3>Wishlist</h3>
          <button className="close-btn" onClick={closeWishlist}>
            <i className="fas fa-times" />
          </button>
        </div>

        <div className="panel-content">
          {wishlist.length === 0 ? (
            <div className="empty">No items in wishlist.</div>
          ) : (
            wishlist.map((item) => {
              const product = item.product || item;
              
              // Use the correct field names from the debug output
              const productName = product.name || "Product";
              const productPrice = product.price || 0;
              
              // Use image_url from the debug output
              const imageUrl = product.image_url || product.images?.[0] || "";

              return (
                <div key={item.id} className="line-item">
                  {imageUrl ? (
                    <img src={imageUrl} alt={productName} onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }} />
                  ) : null}
                  <div className="image-placeholder" style={{display: imageUrl ? 'none' : 'flex'}}>
                    No Image
                  </div>
                  <div className="li-info">
                    <div className="li-title">{productName}</div>
                    <div className="li-meta">{formatPrice(productPrice)}</div>
                  </div>
                  <div className="li-actions">
                    <button 
                      className="add-to-cart"
                      onClick={() => moveWishlistToCart(item.id)}
                    >
                      Add to Cart
                    </button>
                    <button 
                      className="remove"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}