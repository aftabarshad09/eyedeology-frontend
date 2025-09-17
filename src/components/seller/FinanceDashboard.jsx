// src/components/seller/FinanceDashboard.jsx
import React, { useState, useEffect } from 'react';
import './seller-style/finance.css';

export default function FinanceDashboard() {
  const [financeData, setFinanceData] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    monthlyData: []
  });
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFinanceData();
  }, [selectedMonth, selectedYear]);

  const fetchFinanceData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(
        `http://localhost:8000/admin/finance?month=${selectedMonth}&year=${selectedYear}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        setFinanceData(data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching finance data:', error);
      setLoading(false);
    }
  };

  const exportReport = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(
        `http://localhost:8000/admin/finance/export?month=${selectedMonth}&year=${selectedYear}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `finance-report-${selectedMonth}-${selectedYear}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Error exporting report:', error);
    }
  };

  if (loading) return <div className="loading">Loading finance data...</div>;

  return (
    <div className="finance-dashboard">
      <div className="finance-header">
        <h1>Finance Dashboard</h1>
        <div className="finance-controls">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
              <option key={month} value={month}>
                {new Date(2000, month - 1).toLocaleString('default', { month: 'long' })}
              </option>
            ))}
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
          >
            {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          <button onClick={exportReport} className="btn-export">
            <i className="fas fa-download"></i>
            Export Report
          </button>
        </div>
      </div>

      <div className="finance-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-dollar-sign"></i>
          </div>
          <div className="stat-content">
            <h3>${financeData.totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-shopping-bag"></i>
          </div>
          <div className="stat-content">
            <h3>{financeData.totalOrders}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="stat-content">
            <h3>${financeData.averageOrderValue.toFixed(2)}</h3>
            <p>Average Order Value</p>
          </div>
        </div>
      </div>

      <div className="revenue-chart">
        <h2>Monthly Revenue</h2>
        <div className="chart-container">
          {/* This would be replaced with an actual chart library like Chart.js */}
          <div className="chart-placeholder">
            <i className="fas fa-chart-bar"></i>
            <p>Revenue chart would be displayed here</p>
          </div>
        </div>
      </div>

      <div className="transactions-table">
        <h2>Recent Transactions</h2>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {financeData.monthlyData.slice(0, 10).map((transaction, index) => (
              <tr key={index}>
                <td>#{transaction.order_id}</td>
                <td>{new Date(transaction.date).toLocaleDateString()}</td>
                <td>{transaction.customer_name}</td>
                <td>${transaction.amount}</td>
                <td>
                  <span className={`status-badge status-${transaction.status}`}>
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}