// src/pages/Orders.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../style/Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all"); // all, pending, delivered, cancelled

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:8000/api/orders", {
          credentials: 'include'
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setOrders(data);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError("Failed to load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = filter === "all" 
    ? orders 
    : orders.filter(order => order.status.toLowerCase() === filter);

  const getStatusIcon = (status) => {
    switch(status.toLowerCase()) {
      case 'delivered': return 'fas fa-check-circle';
      case 'shipped': return 'fas fa-shipping-fast';
      case 'processing': return 'fas fa-cog';
      case 'pending': return 'fas fa-clock';
      case 'cancelled': return 'fas fa-times-circle';
      default: return 'fas fa-info-circle';
    }
  };

  if (loading) {
    return (
      <div className="orders-container">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-container">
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

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="orders-empty">
          <i className="fas fa-shopping-bag"></i>
          <h2>No orders yet</h2>
          <p>Start shopping to see your orders here</p>
          <Link to="/products" className="shop-now-btn">
            <i className="fas fa-shopping-cart"></i> Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h1 className="orders-title">
        <i className="fas fa-history"></i> Order History
      </h1>
      
      <div className="orders-filter">
        <button 
          className={filter === "all" ? "active" : ""} 
          onClick={() => setFilter("all")}
        >
          <i className="fas fa-list"></i> All Orders
        </button>
        <button 
          className={filter === "pending" ? "active" : ""} 
          onClick={() => setFilter("pending")}
        >
          <i className="fas fa-clock"></i> Pending
        </button>
        <button 
          className={filter === "processing" ? "active" : ""} 
          onClick={() => setFilter("processing")}
        >
          <i className="fas fa-cog"></i> Processing
        </button>
        <button 
          className={filter === "shipped" ? "active" : ""} 
          onClick={() => setFilter("shipped")}
        >
          <i className="fas fa-shipping-fast"></i> Shipped
        </button>
        <button 
          className={filter === "delivered" ? "active" : ""} 
          onClick={() => setFilter("delivered")}
        >
          <i className="fas fa-check-circle"></i> Delivered
        </button>
        <button 
          className={filter === "cancelled" ? "active" : ""} 
          onClick={() => setFilter("cancelled")}
        >
          <i className="fas fa-times-circle"></i> Cancelled
        </button>
      </div>

      <div className="orders-stats">
        <div className="stat-card">
          <h3>{orders.length}</h3>
          <p>Total Orders</p>
        </div>
        <div className="stat-card">
          <h3>{orders.filter(o => o.status.toLowerCase() === 'delivered').length}</h3>
          <p>Delivered</p>
        </div>
        <div className="stat-card">
          <h3>${orders.reduce((total, order) => total + order.total, 0).toFixed(2)}</h3>
          <p>Total Spent</p>
        </div>
      </div>

      <div className="orders-list">
        {filteredOrders.length === 0 ? (
          <div className="no-orders-filter">
            <i className="fas fa-filter"></i>
            <p>No orders match the selected filter</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <div className="order-meta">
                  <span className="order-id">Order #: {order.id}</span>
                  <span className="order-date">
                    <i className="fas fa-calendar-alt"></i> 
                    {new Date(order.date).toLocaleDateString()}
                  </span>
                </div>
                <span className={`order-status ${order.status.toLowerCase()}`}>
                  <i className={getStatusIcon(order.status)}></i> {order.status}
                </span>
              </div>
              
              <div className="order-items-preview">
                {order.items.slice(0, 3).map((item, i) => (
                  <div className="preview-item" key={i}>
                    <img src={item.image} alt={item.name} />
                    {order.items.length > 3 && i === 2 && (
                      <div className="more-items">+{order.items.length - 3} more</div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="order-details">
                <div className="items-count">
                  <i className="fas fa-box"></i> {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                </div>
                <div className="order-total">
                  Total: <strong>${order.total.toFixed(2)}</strong>
                </div>
              </div>
              
              <div className="order-actions">
                <Link to={`/track-order/${order.id}`} className="track-btn">
                  <i className="fas fa-map-marker-alt"></i> Track Order
                </Link>
                <Link to={`/order-details/${order.id}`} className="details-btn">
                  <i className="fas fa-eye"></i> View Details
                </Link>
                {order.status.toLowerCase() === 'delivered' && (
                  <button className="reorder-btn">
                    <i className="fas fa-redo"></i> Reorder
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;