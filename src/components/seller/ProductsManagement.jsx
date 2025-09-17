// src/components/seller/ProductsManagement.jsx
import React, { useState, useEffect } from 'react';
import ProductForm from './ProductForm';
import './seller-style/products.css';

export default function ProductsManagement() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchTerm, categoryFilter, statusFilter, sortBy]);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:8000/admin/products', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setProducts(data.items || data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const filterAndSortProducts = () => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
      const matchesStatus = statusFilter === 'all' || 
                           (statusFilter === 'inStock' ? product.stock > 0 : product.stock === 0);
      
      return matchesSearch && matchesCategory && matchesStatus;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.created_at) - new Date(a.created_at);
        case 'oldest':
          return new Date(a.created_at) - new Date(b.created_at);
        case 'priceHigh':
          return b.price - a.price;
        case 'priceLow':
          return a.price - b.price;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:8000/admin/products/${productId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        setProducts(products.filter(p => p.id !== productId));
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const toggleProductStatus = async (productId, currentStatus) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:8000/admin/products/${productId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ active: !currentStatus })
      });
      
      if (response.ok) {
        fetchProducts(); // Refresh the list
      }
    } catch (error) {
      console.error('Error toggling product status:', error);
    }
  };

  const getCategories = () => {
    const categories = new Set(products.map(p => p.category).filter(Boolean));
    return ['all', ...Array.from(categories)];
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="products-management">
      <div className="products-header">
        <div className="header-left">
          <h1>Products Management</h1>
          <p>{filteredProducts.length} products found</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <i className="fas fa-plus"></i>
          Add New Product
        </button>
      </div>

      <div className="products-filters">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Category:</label>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            {getCategories().map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Status:</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="inStock">In Stock</option>
            <option value="outOfStock">Out of Stock</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image_url} alt={product.name} />
              <div className="product-badges">
                {product.stock === 0 && <span className="badge out-of-stock">Out of Stock</span>}
                {product.special_price && <span className="badge sale">Sale</span>}
                {product.collection === 'new' && <span className="badge new">New</span>}
              </div>
              <button 
                className={`status-toggle ${product.active ? 'active' : 'inactive'}`}
                onClick={() => toggleProductStatus(product.id, product.active)}
                title={product.active ? 'Deactivate' : 'Activate'}
              >
                <i className={`fas fa-power-off`}></i>
              </button>
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="category">{product.category || 'Uncategorized'}</p>
              
              <div className="price-section">
                {product.special_price ? (
                  <>
                    <span className="special-price">${product.special_price}</span>
                    <span className="original-price">${product.price}</span>
                    <span className="discount">
                      {Math.round((1 - product.special_price / product.price) * 100)}% off
                    </span>
                  </>
                ) : (
                  <span className="price">${product.price}</span>
                )}
              </div>

              <div className="stock-info">
                <span className={`stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                  {product.stock} in stock
                </span>
                <span className="rating">
                  <i className="fas fa-star"></i>
                  {product.rating || '0.0'}
                </span>
              </div>

              <div className="product-actions">
                <button 
                  className="btn-edit"
                  onClick={() => {
                    setEditingProduct(product);
                    setShowForm(true);
                  }}
                  title="Edit Product"
                >
                  <i className="fas fa-edit"></i>
                </button>
                
                <button 
                  className="btn-view"
                  onClick={() => window.open(`/product/${product.id}`, '_blank')}
                  title="View Product"
                >
                  <i className="fas fa-eye"></i>
                </button>
                
                <button 
                  className="btn-delete"
                  onClick={() => handleDelete(product.id)}
                  title="Delete Product"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && !loading && (
        <div className="empty-state">
          <i className="fas fa-box-open"></i>
          <h3>No products found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}

      {showForm && (
        <ProductForm 
          product={editingProduct}
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
          onSave={() => {
            setShowForm(false);
            setEditingProduct(null);
            fetchProducts();
          }}
        />
      )}
    </div>
  );
}