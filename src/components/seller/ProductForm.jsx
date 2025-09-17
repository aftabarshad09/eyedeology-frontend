// src/components/seller/ProductForm.jsx
import React, { useState, useEffect, useRef } from 'react';
import './seller-style/productform.css';

const CATEGORY_OPTIONS = ["Frames", "Kids", "Sports", "Sunglasses", "Eyeglasses", "Men", "Women", "Unisex"];
const TYPE_OPTIONS = ["eyeglasses", "sunglasses", "sport", "reading"];
const GENDER_OPTIONS = ["men", "women", "kids", "unisex"];
const COLLECTION_OPTIONS = ["summer", "winter", "all"];
const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL"];
const COLOR_OPTIONS = [
  { label: "Black", value: "#000000" },
  { label: "Tortoise", value: "#8B6D5C" },
  { label: "Gold", value: "#D4AF37" },
  { label: "Silver", value: "#C0C0C0" },
  { label: "Blue", value: "#1E90FF" },
  { label: "Red", value: "#FF4C4C" },
  { label: "Brown", value: "#8B4513" },
  { label: "Green", value: "#228B22" },
  { label: "Pink", value: "#FFC0CB" },
  { label: "Purple", value: "#9370DB" },
  { label: "White", value: "#FFFFFF" },
  { label: "Transparent", value: "transparent" },
];

export default function ProductForm({ product, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: 0,
    image_url: '',
    images: [],
    category: '',
    type: '',
    gender: '',
    collection: '',
    keywords: [],
    sizes: [],
    colors: [],
    video_url: '',
    variants: []
  });

  const [newImage, setNewImage] = useState('');
  const [newKeyword, setNewKeyword] = useState('');
  const [newVariant, setNewVariant] = useState({
    name: '',
    price: '',
    stock: 0,
    color: '',
    size: '',
    image: ''
  });

  const [uploadMethod, setUploadMethod] = useState('url'); // 'url' or 'file'
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);
  const galleryFileInputRef = useRef(null);
  const variantFileInputRef = useRef(null);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        stock: product.stock || 0,
        image_url: product.image_url || '',
        images: product.images || [],
        category: product.category || '',
        type: product.type || '',
        gender: product.gender || '',
        collection: product.collection || '',
        keywords: product.keywords || [],
        sizes: product.sizes || [],
        colors: product.colors || [],
        video_url: product.video_url || '',
        variants: product.variants || []
      });
    }
  }, [product]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field, value, action = 'add') => {
    setFormData(prev => ({
      ...prev,
      [field]: action === 'add' 
        ? [...prev[field], value] 
        : prev[field].filter(item => item !== value)
    }));
  };

  // Simulate file upload with progress
  const simulateUpload = (file) => {
    return new Promise((resolve) => {
      setUploading(true);
      setUploadProgress(0);
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploading(false);
            // Create a blob URL for the uploaded file
            const blobUrl = URL.createObjectURL(file);
            resolve(blobUrl);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    });
  };

  const handleMainImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = await simulateUpload(file);
      handleInputChange('image_url', imageUrl);
    }
  };

  const handleGalleryImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setUploading(true);
      
      for (const file of files) {
        const imageUrl = await simulateUpload(file);
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, imageUrl]
        }));
      }
      
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleVariantImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = await simulateUpload(file);
      setNewVariant(prev => ({ ...prev, image: imageUrl }));
    }
  };

  const addImage = () => {
    if (newImage.trim()) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, newImage.trim()]
      }));
      setNewImage('');
    }
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const addKeyword = () => {
    if (newKeyword.trim()) {
      setFormData(prev => ({
        ...prev,
        keywords: [...prev.keywords, newKeyword.trim()]
      }));
      setNewKeyword('');
    }
  };

  const removeKeyword = (index) => {
    setFormData(prev => ({
      ...prev,
      keywords: prev.keywords.filter((_, i) => i !== index)
    }));
  };

  const addVariant = () => {
    if (newVariant.name && newVariant.price) {
      setFormData(prev => ({
        ...prev,
        variants: [...prev.variants, { ...newVariant }]
      }));
      setNewVariant({ name: '', price: '', stock: 0, color: '', size: '', image: '' });
    }
  };

  const removeVariant = (index) => {
    setFormData(prev => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('adminToken');
      const url = product 
        ? `http://localhost:8000/admin/products/${product.id}`
        : 'http://localhost:8000/admin/products';
      
      const method = product ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        onSave();
      } else {
        console.error('Error saving product');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="product-form-overlay">
      <div className="product-form-modal">
        <div className="form-header">
          <h2>{product ? 'Edit' : 'Add'} Product</h2>
          <button onClick={onClose} className="close-btn">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-section">
            <h3>Basic Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Price *</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Stock *</label>
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => handleInputChange('stock', parseInt(e.target.value))}
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                >
                  <option value="">Select Category</option>
                  {CATEGORY_OPTIONS.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                >
                  <option value="">Select Type</option>
                  {TYPE_OPTIONS.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                >
                  <option value="">Select Gender</option>
                  {GENDER_OPTIONS.map(gender => (
                    <option key={gender} value={gender}>{gender}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Collection</label>
                <select
                  value={formData.collection}
                  onChange={(e) => handleInputChange('collection', e.target.value)}
                >
                  <option value="">Select Collection</option>
                  {COLLECTION_OPTIONS.map(col => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Images & Media</h3>
            
            {/* Main Image Upload */}
            <div className="form-group">
              <label>Main Image (White Background) *</label>
              <div className="upload-method-tabs">
                <button 
                  type="button" 
                  className={uploadMethod === 'url' ? 'active' : ''}
                  onClick={() => setUploadMethod('url')}
                >
                  URL
                </button>
                <button 
                  type="button" 
                  className={uploadMethod === 'file' ? 'active' : ''}
                  onClick={() => setUploadMethod('file')}
                >
                  Upload File
                </button>
              </div>
              
              {uploadMethod === 'url' ? (
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => handleInputChange('image_url', e.target.value)}
                  required
                  placeholder="https://example.com/white-bg-image.jpg"
                />
              ) : (
                <div className="file-upload-container">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleMainImageUpload}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                  <button 
                    type="button" 
                    className="btn-upload"
                    onClick={() => fileInputRef.current.click()}
                  >
                    <i className="fas fa-cloud-upload-alt"></i> Choose Image
                  </button>
                  {uploading && (
                    <div className="upload-progress">
                      <div 
                        className="progress-bar" 
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                      <span>{uploadProgress}%</span>
                    </div>
                  )}
                  {formData.image_url && (
                    <div className="image-preview">
                      <img src={formData.image_url} alt="Preview" />
                      <button 
                        type="button" 
                        className="btn-remove"
                        onClick={() => handleInputChange('image_url', '')}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Gallery Images */}
            <div className="form-group">
              <label>Gallery Images</label>
              <div className="upload-method-tabs">
                <button 
                  type="button" 
                  className={uploadMethod === 'url' ? 'active' : ''}
                  onClick={() => setUploadMethod('url')}
                >
                  URL
                </button>
                <button 
                  type="button" 
                  className={uploadMethod === 'file' ? 'active' : ''}
                  onClick={() => setUploadMethod('file')}
                >
                  Upload File
                </button>
              </div>
              
              {uploadMethod === 'url' ? (
                <div className="array-input">
                  <input
                    type="url"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    placeholder="Add gallery image URL"
                  />
                  <button type="button" onClick={addImage} className="btn-secondary">
                    Add
                  </button>
                </div>
              ) : (
                <div className="file-upload-container">
                  <input
                    type="file"
                    ref={galleryFileInputRef}
                    onChange={handleGalleryImageUpload}
                    accept="image/*"
                    multiple
                    style={{ display: 'none' }}
                  />
                  <button 
                    type="button" 
                    className="btn-upload"
                    onClick={() => galleryFileInputRef.current.click()}
                  >
                    <i className="fas fa-cloud-upload-alt"></i> Choose Images
                  </button>
                </div>
              )}
              
              <div className="gallery-preview">
                {formData.images.map((image, index) => (
                  <div key={index} className="gallery-item">
                    <img src={image} alt={`Gallery ${index + 1}`} />
                    <button type="button" onClick={() => removeImage(index)} className="btn-remove">
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Video URL</label>
              <input
                type="url"
                value={formData.video_url}
                onChange={(e) => handleInputChange('video_url', e.target.value)}
                placeholder="https://example.com/video.mp4"
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Variants</h3>
            <div className="variant-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Variant Name</label>
                  <input
                    type="text"
                    value={newVariant.name}
                    onChange={(e) => setNewVariant(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Large, Blue"
                  />
                </div>

                <div className="form-group">
                  <label>Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newVariant.price}
                    onChange={(e) => setNewVariant(prev => ({ ...prev, price: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label>Stock</label>
                  <input
                    type="number"
                    value={newVariant.stock}
                    onChange={(e) => setNewVariant(prev => ({ ...prev, stock: parseInt(e.target.value) }))}
                  />
                </div>

                <div className="form-group">
                  <label>Color</label>
                  <select
                    value={newVariant.color}
                    onChange={(e) => setNewVariant(prev => ({ ...prev, color: e.target.value }))}
                  >
                    <option value="">Select Color</option>
                    {COLOR_OPTIONS.map(color => (
                      <option key={color.value} value={color.value}>{color.label}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Size</label>
                  <select
                    value={newVariant.size}
                    onChange={(e) => setNewVariant(prev => ({ ...prev, size: e.target.value }))}
                  >
                    <option value="">Select Size</option>
                    {SIZE_OPTIONS.map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Variant Image</label>
                  <input
                    type="file"
                    ref={variantFileInputRef}
                    onChange={handleVariantImageUpload}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                  <button 
                    type="button" 
                    className="btn-upload"
                    onClick={() => variantFileInputRef.current.click()}
                  >
                    <i className="fas fa-cloud-upload-alt"></i> Upload Image
                  </button>
                  {newVariant.image && (
                    <div className="image-preview small">
                      <img src={newVariant.image} alt="Variant preview" />
                      <button 
                        type="button" 
                        className="btn-remove"
                        onClick={() => setNewVariant(prev => ({ ...prev, image: '' }))}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button type="button" onClick={addVariant} className="btn-secondary">
                Add Variant
              </button>

              <div className="variants-list">
                {formData.variants.map((variant, index) => (
                  <div key={index} className="variant-item">
                    <div className="variant-info">
                      <span className="variant-name">{variant.name}</span>
                      <span>${variant.price}</span>
                      <span>Stock: {variant.stock}</span>
                      {variant.color && (
                        <span className="color-indicator" style={{ backgroundColor: variant.color }}></span>
                      )}
                      {variant.size && <span>Size: {variant.size}</span>}
                      {variant.image && (
                        <div className="variant-image">
                          <img src={variant.image} alt="Variant" />
                        </div>
                      )}
                    </div>
                    <button type="button" onClick={() => removeVariant(index)} className="btn-remove">
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Additional Information</h3>
            <div className="form-group">
              <label>Description</label>
              <textarea
                rows="4"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Product description..."
              />
            </div>

            <div className="form-group">
              <label>Keywords</label>
              <div className="array-input">
                <input
                  type="text"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  placeholder="Add keyword"
                />
                <button type="button" onClick={addKeyword} className="btn-secondary">
                  Add
                </button>
              </div>
              <div className="array-list">
                {formData.keywords.map((keyword, index) => (
                  <div key={index} className="array-item">
                    <span>{keyword}</span>
                    <button type="button" onClick={() => removeKeyword(index)} className="btn-remove">
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Sizes</label>
              <div className="checkbox-group">
                {SIZE_OPTIONS.map(size => (
                  <label key={size} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.sizes.includes(size)}
                      onChange={(e) => handleArrayChange('sizes', size, e.target.checked ? 'add' : 'remove')}
                    />
                    {size}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Colors</label>
              <div className="color-checkbox-group">
                {COLOR_OPTIONS.map(color => (
                  <label key={color.value} className="color-checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.colors.includes(color.value)}
                      onChange={(e) => handleArrayChange('colors', color.value, e.target.checked ? 'add' : 'remove')}
                    />
                    <span 
                      className="color-swatch" 
                      style={{ backgroundColor: color.value }}
                      title={color.label}
                    ></span>
                    {color.label}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-save" disabled={uploading}>
              {uploading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Uploading...
                </>
              ) : (
                <>
                  {product ? 'Update' : 'Create'} Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}