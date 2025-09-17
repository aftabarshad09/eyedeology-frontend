import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useShop } from "../pages/shopcontext";
import "../style/productdetail.css";

const API_URL = "http://127.0.0.1:8000/api/v1";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useShop?.() || {};
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Check if product is in wishlist
  const isWished = isInWishlist ? isInWishlist(id) : false;

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_URL}/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);

        if (data.images && data.images.length > 0) {
          setMainImage(data.images[0]);
        } else if (data.image_url) {
          setMainImage(data.image_url);
        }

        // Fetch related products (category-based)
        if (data.category) {
          try {
            const relatedRes = await fetch(`${API_URL}/products?category=${data.category}&limit=4`);
            if (relatedRes.ok) {
              const relatedData = await relatedRes.json();
              const relatedItems = Array.isArray(relatedData.items) ? relatedData.items : [];
              setRelatedProducts(relatedItems.filter((p) => p.id !== data.id));
            }
          } catch (relatedError) {
            console.warn("Failed to fetch related products:", relatedError);
            setRelatedProducts([]);
          }
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("❌ Failed to load product details");
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // Handle add to cart
  const handleAddToCart = () => {
    if (addToCart) {
      addToCart({
        ...product,
        selectedColor,
        selectedSize
      }, quantity);
      // alert("Product added to cart!");
    }
  };

  // Handle wishlist toggle
  const handleWishlistToggle = () => {
    if (toggleWishlist) {
      toggleWishlist(product);
    }
  };

  if (loading) return <div className="loading"><i className="fas fa-spinner fa-spin"></i> Loading...</div>;
  if (error) return <div className="error"><i className="fas fa-exclamation-triangle"></i> {error}</div>;
  if (!product) return null;

  // Extract unique colors and sizes from variants
  const colors = product.variants ? [...new Set(product.variants.map(v => v.color).filter(Boolean))] : [];
  const sizes = product.variants ? [...new Set(product.variants.map(v => v.size).filter(Boolean))] : [];

  // Stock calculation
  const getStock = () => {
    if (!selectedColor || !selectedSize || !product.variants) return null;
    const variant = product.variants.find(
      (v) => v.color === selectedColor && v.size === selectedSize
    );
    if (!variant) return null;
    return variant.stock;
  };

  const stockLeft = getStock();

  return (
    <div className="product-detail-container">
      {/* Breadcrumbs */}
      <nav className="breadcrumbs">
        <Link to="/"><i className="fas fa-home"></i> Home</Link> &gt;{" "}
        <Link to={`/category/${product.category}`}>{product.category}</Link> &gt;{" "}
        <span>{product.name}</span>
      </nav>

      {/* MAIN SECTION */}
      <div className="product-detail">
        {/* LEFT: Gallery */}
        <div className="product-gallery">
          <div className="main-image">
            <img src={mainImage} alt={product.name} onError={(e) => {
              e.target.src = "https://via.placeholder.com/600x400?text=Image+Not+Found";
            }} />
          </div>
          <div className="thumbnail-list">
            {product.images && product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`thumbnail-${idx}`}
                className={mainImage === img ? "active" : ""}
                onClick={() => setMainImage(img)}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/100x100?text=Image+Error";
                }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: Info */}
        <div className="product-info">
          <h1>{product.name}</h1>
          
          <div className="price-section">
            <span className="price">${Number(product.price).toFixed(2)}</span>
          </div>

          <p className="description">{product.description}</p>
          
          {product.material && (
            <p className="material"><i className="fas fa-tshirt"></i> Material: {product.material}</p>
          )}

          {/* Quantity Selector */}
          <div className="quantity-section">
            <label htmlFor="quantity">Quantity:</label>
            <div className="quantity-selector">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <input
                type="number"
                id="quantity"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              />
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
          </div>

          {/* Colors */}
          {colors.length > 0 && (
            <div className="variant-section">
              <h3><i className="fas fa-palette"></i> Colors</h3>
              <div className="color-options">
                {colors.map((color) => (
                  <button
                    key={color}
                    className={`color-btn ${selectedColor === color ? "selected" : ""}`}
                    onClick={() => setSelectedColor(color)}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {sizes.length > 0 && (
            <div className="variant-section">
              <h3><i className="fas fa-ruler"></i> Sizes</h3>
              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? "selected" : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stock Info */}
          {selectedColor && selectedSize && (
            <p className="stock-info">
              {stockLeft > 0 ? (
                stockLeft <= 3 ? (
                  <span className="low-stock"><i className="fas fa-exclamation-circle"></i> Only {stockLeft} left!</span>
                ) : (
                  <span className="in-stock"><i className="fas fa-check-circle"></i> {stockLeft} in stock</span>
                )
              ) : (
                <span className="out-stock"><i className="fas fa-times-circle"></i> Out of stock</span>
              )}
            </p>
          )}

          {/* Actions */}
          <div className="actions">
            <button 
              className="btn-cart" 
              onClick={handleAddToCart}
              disabled={!stockLeft || stockLeft <= 0 || !selectedColor || !selectedSize}
            >
              <i className="fas fa-shopping-cart"></i> Add to Cart
            </button>
            <button 
              className={`btn-wishlist ${isWished ? "wished" : ""}`}
              onClick={handleWishlistToggle}
            >
              <i className={`${isWished ? "fas" : "far"} fa-heart`}></i> Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Variant Cards */}
      {product.variants && product.variants.length > 0 && (
        <div className="variants-section">
          <h2><i className="fas fa-th-large"></i> Available Variants</h2>
          <div className="variant-cards">
            {product.variants.map((variant, idx) => (
              <div key={idx} className="variant-card">
                <img src={mainImage} alt={variant.color} />
                <p><strong>Color:</strong> {variant.color}</p>
                <p><strong>Size:</strong> {variant.size}</p>
                <p><strong>Stock:</strong> {variant.stock}</p>
                <p><strong>Price:</strong> ${Number(variant.price).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="related-section">
          <h2><i className="fas fa-random"></i> Related Products</h2>
          <div className="related-cards">
            {relatedProducts.map((rp) => (
              <RelatedProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </div>
      )}

      {/* Reviews */}
      <div className="reviews-section">
        <h2><i className="fas fa-comments"></i> Customer Reviews</h2>
        <p>No reviews yet</p>
      </div>
    </div>
  );
};

// Related Product Card Component
const RelatedProductCard = ({ product }) => {
  // Extract unique colors and sizes from variants
  const colors = product.variants ? [...new Set(product.variants.map(v => v.color).filter(Boolean))] : [];
  const sizes = product.variants ? [...new Set(product.variants.map(v => v.size).filter(Boolean))] : [];

  return (
    <div className="related-card">
      <Link to={`/product/${product.id}`}>
        <div className="related-card-image">
          <img src={product.image_url || product.images?.[0] || "https://via.placeholder.com/200x200?text=No+Image"} 
               alt={product.name} 
               onError={(e) => {
                 e.target.src = "https://via.placeholder.com/200x200?text=Image+Error";
               }} />
        </div>
        <div className="related-card-content">
          <h3>{product.name}</h3>
          <p className="related-price">${Number(product.price).toFixed(2)}</p>
          <p className="related-category">{product.category}</p>
          
          {sizes.length > 0 && (
            <div className="related-sizes">
              <span>Sizes: </span>
              {sizes.slice(0, 3).map((size, idx) => (
                <span key={idx} className="size-badge">{size}</span>
              ))}
              {sizes.length > 3 && <span className="more-sizes">+{sizes.length - 3} more</span>}
            </div>
          )}
          
          {colors.length > 0 && (
            <div className="related-colors">
              <span>Colors: </span>
              {colors.slice(0, 3).map((color, idx) => (
                <span 
                  key={idx} 
                  className="color-badge"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
              {colors.length > 3 && <span className="more-colors">+{colors.length - 3} more</span>}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductDetail;