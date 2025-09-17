// src/components/seller/OrdersManagement.jsx
import React, { useState, useEffect } from 'react';
import './seller-style/orders.css';

export default function OrdersManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, [filter]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const url = filter === 'all' 
        ? 'http://localhost:8000/admin/orders'
        : `http://localhost:8000/admin/orders?status=${filter}`;
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:8000/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (response.ok) {
        fetchOrders(); // Refresh orders
      }
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'processing': return 'status-processing';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-pending';
    }
  };

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="orders-management">
      <div className="orders-header">
        <h1>Orders Management</h1>
        <div className="filter-tabs">
          <button 
            className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('all')}
          >
            All Orders
          </button>
          <button 
            className={filter === 'pending' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={filter === 'processing' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('processing')}
          >
            Processing
          </button>
          <button 
            className={filter === 'shipped' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('shipped')}
          >
            Shipped
          </button>
          <button 
            className={filter === 'delivered' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('delivered')}
          >
            Delivered
          </button>
        </div>
      </div>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-box-open"></i>
            <h3>No orders found</h3>
            <p>There are no orders matching your criteria.</p>
          </div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <span className="order-id">Order #{order.id}</span>
                  <span className="order-date">
                    {new Date(order.created_at).toLocaleDateString()}
                  </span>
                  <span className="order-customer">{order.customer_name}</span>
                </div>
                <div className="order-amount">${order.total_amount}</div>
              </div>

              <div className="order-details">
                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <img src={item.image_url} alt={item.name} />
                      <div className="item-info">
                        <h4>{item.name}</h4>
                        <p>Quantity: {item.quantity}</p>
                        <p>Price: ${item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-status">
                  <span className={`status-badge ${getStatusBadgeClass(order.status)}`}>
                    {order.status}
                  </span>
                  
                  <div className="status-actions">
                    {order.status === 'pending' && (
                      <button 
                        className="btn-process"
                        onClick={() => updateOrderStatus(order.id, 'processing')}
                      >
                        Process Order
                      </button>
                    )}
                    {order.status === 'processing' && (
                      <button 
                        className="btn-ship"
                        onClick={() => updateOrderStatus(order.id, 'shipped')}
                      >
                        Mark as Shipped
                      </button>
                    )}
                    {order.status === 'shipped' && (
                      <button 
                        className="btn-deliver"
                        onClick={() => updateOrderStatus(order.id, 'delivered')}
                      >
                        Mark as Delivered
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="order-footer">
                <div className="shipping-address">
                  <h4>Shipping Address</h4>
                  <p>{order.shipping_address}</p>
                </div>
                <div className="order-notes">
                  <h4>Customer Notes</h4>
                  <p>{order.customer_notes || 'No notes provided'}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}