// src/pages/TrackOrder.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../style/TrackOrder.css";

const steps = ["Order Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"];

const TrackOrder = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8000/api/orders/track/${orderId}`, {
          credentials: 'include'
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setOrder(data);
      } catch (err) {
        console.error("Error tracking order:", err);
        setError("Failed to load order details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="track-container">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="track-container">
        <div className="error-message">
          <i className="fas fa-exclamation-circle"></i>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            <i className="fas fa-redo"></i> Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="track-container">
        <div className="not-found">
          <i className="fas fa-search"></i>
          <h2>Order Not Found</h2>
          <p>We couldn't find an order with ID: {orderId}</p>
        </div>
      </div>
    );
  }

  const activeIndex = steps.indexOf(order.status);
  const estimatedDelivery = order.estimatedDelivery 
    ? new Date(order.estimatedDelivery).toLocaleDateString() 
    : "Calculating...";

  return (
    <div className="track-container">
      <h1 className="track-title">
        <i className="fas fa-map-marker-alt"></i> Track Your Order
      </h1>
      
      <div className="order-info-card">
        <div className="order-header">
          <h2>Order #{order.id}</h2>
          <span className={`order-status-badge status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
            {order.status}
          </span>
        </div>
        
        <div className="order-details-grid">
          <div className="detail-item">
            <label><i className="fas fa-calendar-alt"></i> Order Date</label>
            <p>{new Date(order.date).toLocaleDateString()}</p>
          </div>
          <div className="detail-item">
            <label><i className="fas fa-truck"></i> Estimated Delivery</label>
            <p>{estimatedDelivery}</p>
          </div>
          <div className="detail-item">
            <label><i className="fas fa-money-bill-wave"></i> Total Amount</label>
            <p>${order.total.toFixed(2)}</p>
          </div>
          <div className="detail-item">
            <label><i className="fas fa-credit-card"></i> Payment Method</label>
            <p>{order.paymentMethod}</p>
          </div>
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-bar">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`step ${index <= activeIndex ? "active" : ""} ${index === activeIndex ? "current" : ""}`}
            >
              <div className="circle">
                {index < activeIndex ? (
                  <i className="fas fa-check"></i>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span className="step-label">{step}</span>
              {index === activeIndex && order.statusDetails && (
                <div className="status-details">
                  <p>{order.statusDetails}</p>
                  {order.updatedAt && (
                    <span className="status-time">
                      Updated: {new Date(order.updatedAt).toLocaleString()}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {order.items && order.items.length > 0 && (
        <div className="order-items-section">
          <h3><i className="fas fa-box-open"></i> Order Items</h3>
          <div className="order-items-list">
            {order.items.map((item, i) => (
              <div className="order-item-card" key={i}>
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity}</p>
                  <p>Price: ${item.price.toFixed(2)} each</p>
                  <p className="item-total">Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {order.shippingAddress && (
        <div className="shipping-info">
          <h3><i className="fas fa-truck"></i> Shipping Information</h3>
          <div className="address-card">
            <p><strong>{order.shippingAddress.name}</strong></p>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
            <p>{order.shippingAddress.phone}</p>
          </div>
        </div>
      )}

      {order.trackingNumber && (
        <div className="tracking-info">
          <h3><i className="fas fa-shipping-fast"></i> Tracking Details</h3>
          <div className="tracking-card">
            <p>
              <strong>Tracking Number:</strong> {order.trackingNumber}
            </p>
            {order.trackingUrl && (
              <a href={order.trackingUrl} target="_blank" rel="noopener noreferrer" className="tracking-link">
                <i className="fas fa-external-link-alt"></i> Track on carrier's website
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;