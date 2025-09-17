// src/components/CartPanel.jsx
import React from "react";
import { useShop } from "../pages/shopcontext";
import { useNavigate } from "react-router-dom";
import "../style/panel.css";

export default function CartPanel() {
  const { 
    isCartOpen, 
    closeCart, 
    subtotal, 
    tax, 
    shipping, 
    total, 
    cart, 
    removeFromCart, 
    changeQty 
  } = useShop();
  
  const navigate = useNavigate();

  const goToCheckout = () => {
    closeCart();
    navigate("/checkout");
  };

  // Safe price formatter
  const formatPrice = (value) => {
    const num = Number(value);
    return isNaN(num) ? "$0.00" : `$${num.toFixed(2)}`;
  };

  return (
    <div className={`overlay ${isCartOpen ? "show" : ""}`} onClick={closeCart}>
      <div className="panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <h3>
            <i className="fas fa-shopping-bag" /> Your Cart
          </h3>
          <button className="close-btn" onClick={closeCart}>
            <i className="fas fa-times" />
          </button>
        </div>

        <div className="panel-content">
          <div className="panel-left" style={{ overflowY: "auto", maxHeight: "70vh" }}>
            {cart.length === 0 ? (
              <div className="empty">Your cart is empty.</div>
            ) : (
              cart.map((item) => {
                const product = item.product || item;
                
                // Use the correct field names from the debug output
                const productName = product.name || "Product";
                const productPrice = product.price || 0;
                
                // Use image_url from the debug output
                const imageUrl = product.image_url || product.images?.[0] || "";

                const itemPrice = Number(productPrice) || 0;
                const quantity = item.quantity || 1;
                const itemTotal = itemPrice * quantity;

                return (
                  <div className="line-item" key={item.id}>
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
                      <div className="li-meta">{formatPrice(itemPrice)} each</div>
                      <div className="qty">
                        <button onClick={() => changeQty(item.id, -1)}>-</button>
                        <span>{quantity}</span>
                        <button onClick={() => changeQty(item.id, +1)}>+</button>
                      </div>
                    </div>
                    <div className="li-actions">
                      <div className="li-sub">
                        {formatPrice(itemTotal)}
                      </div>
                      <button className="remove" onClick={() => removeFromCart(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="panel-right">
            <div className="summary">
              <h4>Order Summary</h4>
              <div className="row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="row">
                <span>Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="row">
                <span>Shipping</span>
                <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
              </div>
              <div className="row total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <button className="checkout" onClick={goToCheckout} disabled={cart.length === 0}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}