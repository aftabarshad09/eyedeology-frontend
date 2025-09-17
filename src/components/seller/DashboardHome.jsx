// src/components/seller/DashboardHome.jsx
import React, { useState, useEffect } from 'react';
import './seller-style/dashboard-home.css';

export default function DashboardHome() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    totalProducts: 0,
    monthlyRevenue: 0,
    customerCount: 0
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const [statsRes, ordersRes, productsRes] = await Promise.all([
        fetch('http://localhost:8000/admin/dashboard/stats', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch('http://localhost:8000/admin/orders/recent', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch('http://localhost:8000/admin/products/top', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (ordersRes.ok) setRecentOrders(await ordersRes.json());
      if (productsRes.ok) setTopProducts(await productsRes.json());
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard-home">
      <div className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome to your admin dashboard</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{background: '#4e73df'}}>
            <i className="fas fa-shopping-bag"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.totalOrders}</h3>
            <p>Total Orders</p>
            {/* <span className="stat-trend positive">+12%</span> */}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{background: '#1cc88a'}}>
            <i className="fas fa-dollar-sign"></i>
          </div>
          <div className="stat-content">
            <h3>${stats.totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
            {/* <span className="stat-trend positive">+8%</span> */}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{background: '#f6c23e'}}>
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.pendingOrders}</h3>
            <p>Pending Orders</p>
            {/* <span className="stat-trend negative">-3%</span> */}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{background: '#e74a3b'}}>
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.customerCount}</h3>
            <p>Total Customers</p>
            {/* <span className="stat-trend positive">+0%</span> */}
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="content-left">
          <div className="revenue-chart">
            <h3>Revenue Overview</h3>
            <div className="chart-container">
              <div className="chart-placeholder">
                <i className="fas fa-chart-line"></i>
                <p>Revenue chart visualization</p>
              </div>
            </div>
          </div>

          <div className="recent-activity">
            <h3>Recent Orders</h3>
            <div className="activity-list">
              {recentOrders.map(order => (
                <div key={order.id} className="activity-item">
                  <div className="activity-info">
                    <span className="order-id">#{order.id}</span>
                    <span className="customer">{order.customer_name}</span>
                    <span className="amount">${order.amount}</span>
                  </div>
                  <span className={`status-badge status-${order.status}`}>
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="content-right">
          <div className="top-products">
            <h3>Top Selling Products</h3>
            <div className="products-list">
              {topProducts.map((product, index) => (
                <div key={product.id} className="product-item">
                  <span className="rank">{index + 1}</span>
                  <img src={product.image_url} alt={product.name} />
                  <div className="product-info">
                    <h4>{product.name}</h4>
                    <p>{product.sales} sold</p>
                  </div>
                  <span className="revenue">${product.revenue}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="action-buttons">
              <button className="action-btn">
                <i className="fas fa-plus"></i>
                Add Product
              </button>
              <button className="action-btn">
                <i className="fas fa-truck"></i>
                Process Orders
              </button>
              <button className="action-btn">
                <i className="fas fa-chart-bar"></i>
                View Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}