// src/components/seller/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import './seller-style/dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/admin/products')) setActiveTab('products');
    else if (path.includes('/admin/orders')) setActiveTab('orders');
    else if (path.includes('/admin/finance')) setActiveTab('finance');
    else if (path.includes('/admin/settings')) setActiveTab('settings');
    else setActiveTab('dashboard');
  }, [location]);

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    navigate('/');
  };

  return (
    <div className="seller-dashboard">
      <aside className="seller-sidebar">
        <div className="brand">
          <h1><i className="fas fa-glasses"></i> Eyedeology Admin</h1>
        </div>
        
        <nav className="sidebar-nav">
          <button 
            className={activeTab === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => navigate('/admin')}
          >
            <i className="fas fa-chart-pie"></i>
            <span>Dashboard</span>
          </button>
          
          <button 
            className={activeTab === 'products' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => navigate('/admin/products')}
          >
            <i className="fas fa-box-open"></i>
            <span>Products</span>
          </button>
          
          <button 
            className={activeTab === 'orders' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => navigate('/admin/orders')}
          >
            <i className="fas fa-shopping-bag"></i>
            <span>Orders</span>
            <span className="notification-badge">0</span>
          </button>
          
          <button 
            className={activeTab === 'finance' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => navigate('/admin/finance')}
          >
            <i className="fas fa-chart-line"></i>
            <span>Finance</span>
          </button>
          
          <button 
            className={activeTab === 'settings' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => navigate('/admin/settings')}
          >
            <i className="fas fa-cog"></i>
            <span>Settings</span>
          </button>
        </nav>
        
        <div className="sidebar-footer">
          <button onClick={logout} className="logout-btn">
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="seller-main">
        <Outlet />
      </main>
    </div>
  );
}