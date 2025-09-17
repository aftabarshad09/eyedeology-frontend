import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "./shopcontext";
import "../style/Checkout.css";

export default function Checkout() {
  const { cartItems, subtotal, shipping, tax, total, clearCart } = useShop();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "easypaisa",
    transactionId: "",
    cardNumber: "",
    cardExpiry: "",
    cardCVC: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Dummy order API (backend will replace with real one)
      const response = await fetch("http://127.0.0.1:8000/api/v1/order/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            postalCode: formData.postalCode,
          },
          cart: cartItems,
          payment: {
            method: formData.paymentMethod,
            transactionId: formData.transactionId,
            cardNumber: formData.cardNumber,
          },
          totals: { subtotal, shipping, tax, total },
        }),
      });

      if (response.ok) {
        clearCart();
        navigate("/order-success");
      } else {
        setError("Failed to place order. Try again.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-grid">
        {/* Left: Form */}
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Billing & Shipping</h2>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Street Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="postalCode"
            placeholder="Postal Code"
            value={formData.postalCode}
            onChange={handleChange}
            required
          />

          <h2>Payment Method</h2>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="easypaisa">EasyPaisa</option>
            <option value="jazzcash">JazzCash</option>
            <option value="bank">Bank Transfer</option>
            <option value="card">Visa / MasterCard</option>
          </select>

          {/* Conditional Payment Fields */}
          {["easypaisa", "jazzcash", "bank"].includes(formData.paymentMethod) && (
            <input
              type="text"
              name="transactionId"
              placeholder="Transaction ID"
              value={formData.transactionId}
              onChange={handleChange}
              required
            />
          )}
          {formData.paymentMethod === "card" && (
            <>
              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number"
                value={formData.cardNumber}
                onChange={handleChange}
                required
              />
              <div className="card-details">
                <input
                  type="text"
                  name="cardExpiry"
                  placeholder="MM/YY"
                  value={formData.cardExpiry}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="cardCVC"
                  placeholder="CVC"
                  value={formData.cardCVC}
                  onChange={handleChange}
                  required
                />
              </div>
            </>
          )}

          {error && <p className="error-msg">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        {/* Right: Order Summary */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          {cartItems.length === 0 ? (
            <p>No items in cart.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="summary-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <p>{item.name}</p>
                  <p>
                    {item.quantity} × ${item.price}
                  </p>
                </div>
              </div>
            ))
          )}
          <hr />
          <p>Subtotal: ${subtotal}</p>
          <p>Shipping: ${shipping}</p>
          <p>Tax: ${tax}</p>
          <h3>Total: ${total}</h3>
        </div>
      </div>
    </div>
  );
}
