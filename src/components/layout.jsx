// src/components/layout.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import logo from '../components/images/Logo1.png';
import '../components/layout.css';
import { useShop } from './pages/shopcontext';
import CartPanel from './pages/cart';
import WishlistPanel from './pages/wishlist';
import Toasts from './pages/toast';
import Chatbot from './pages/chatbot';

const Layout = () => {
    const { cartCount, wishCount, openCart, openWishlist, cart, wishlist, toasts } = useShop();

    const [activeCategory, setActiveCategory] = useState(null);
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    // Check login state
    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);
    }, []);

    // Handle resize events
    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 768;
            setIsMobileView(mobile);
            
            // Close menu on resize to desktop if open
            if (!mobile && isCategoriesOpen) {
                setIsCategoriesOpen(false);
                setActiveCategory(null);
                document.body.classList.remove('menu-open');
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isCategoriesOpen]);

    // Handle outside click for dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsCategoriesOpen(false);
                setActiveCategory(null);
                if (window.innerWidth <= 768) {
                    document.body.classList.remove('menu-open');
                }
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Toggle categories dropdown
    const toggleCategories = () => {
        const newState = !isCategoriesOpen;
        setIsCategoriesOpen(newState);
        
        // Handle mobile body class
        if (window.innerWidth <= 768) {
            if (newState) {
                document.body.classList.add('menu-open');
            } else {
                document.body.classList.remove('menu-open');
                setActiveCategory(null);
            }
        } else if (!newState) {
            setActiveCategory(null);
        }
    };

    // Function to handle category hover (desktop)
    const handleCategoryHover = (category) => {
        if (window.innerWidth > 768) {
            setActiveCategory(category);
        }
    };

    // Function to handle category click (mobile)
    const handleCategoryClick = (category) => {
        if (window.innerWidth <= 768) {
            // On mobile, toggle subcategories
            setActiveCategory(activeCategory === category ? null : category);
        } else {
            // On desktop, navigate to category
            navigate(`/products?category=${encodeURIComponent(category)}`);
            setIsCategoriesOpen(false);
            setActiveCategory(null);
        }
    };

    // Function to handle subcategory click
    const handleSubcategoryClick = (subcategory) => {
        navigate(`/products?subcategory=${encodeURIComponent(subcategory)}`);
        setIsCategoriesOpen(false);
        setActiveCategory(null);
        if (window.innerWidth <= 768) {
            document.body.classList.remove('menu-open');
        }
    };

    // Category data structure
    const categories = {
        "Necklaces": {
            "Men": ["Men Fashion Necklaces", "Men Titanium Necklaces"],
            "Women": ["Women Fashion Necklaces"],
            "Unisex": ["Unisex Fashion Necklaces", "Unisex Fashion Pendants"]
        },
        "Rings": {
            "Men": ["Men Fashion Rings"],
            "Women": ["Women Fashion Rings", "Engagement Rings"],
            "Unisex": ["Unisex Fashion Rings"]
        },
        "Bracelets": {
            "Unisex": ["Unisex Fashion Bracelets"],
            "General": ["Bracelets"]
        },
        "Earrings": {
            "Women": ["Women Drop Earrings", "Women Stud Earrings"]
        },
        "Sunglasses": {
            "Men": ["Men Sunglasses"],
            "Women": ["Women Sunglasses"],
            "Unisex": ["Unisex Sunglasses"]
        }
    };

    return (
        <>
            <div>
                {/* Main Header */}
                <header className="header">
                    <div className="content">
                        {/* Logo */}
                        <div className="logo">
                            <Link to="/"><img src={logo} alt="Eyedeology" /></Link>
                        </div>

                        {/* Desktop Navigation - Categories only shown on desktop */}
                        {!isMobileView && (
                            <nav className="nav-links">
                                <div className="dropdown" ref={dropdownRef}>
                                    <button
                                        className="categories-toggle"
                                        onClick={toggleCategories}
                                        onMouseEnter={() => window.innerWidth > 768 && setIsCategoriesOpen(true)}
                                        aria-expanded={isCategoriesOpen}
                                    >
                                        Categories <span className="v-indicator">{isCategoriesOpen ? '▲' : '▼'}</span>
                                    </button>

                                    {isCategoriesOpen && (
                                        <div 
                                            className="categories-menu"
                                            onMouseLeave={() => window.innerWidth > 768 && setIsCategoriesOpen(false)}
                                        >
                                            {Object.keys(categories).map(category => (
                                                <div
                                                    key={category}
                                                    className={`category-item ${activeCategory === category ? 'active' : ''}`}
                                                    onMouseEnter={() => handleCategoryHover(category)}
                                                    onClick={() => handleCategoryClick(category)}
                                                >
                                                    <div className="category-main">
                                                        <span>{category}</span>
                                                        <span className="arrow">›</span>
                                                    </div>

                                                    {activeCategory === category && (
                                                        <div className="subcategories-panel">
                                                            <div className="subcategories-content">
                                                                {Object.keys(categories[category]).map(group => (
                                                                    <div key={group} className="subcategory-group">
                                                                        <h4>{group}</h4>
                                                                        <ul>
                                                                            {categories[category][group].map(subcategory => (
                                                                                <li key={subcategory}>
                                                                                    <button
                                                                                        onClick={(e) => {
                                                                                            e.stopPropagation();
                                                                                            handleSubcategoryClick(subcategory);
                                                                                        }}
                                                                                    >
                                                                                        {subcategory}
                                                                                    </button>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <Link
                                    to="/"
                                    state={{ scrollTo: "productlist" }}
                                >
                                    New Arrivals
                                </Link>
                              
                                <Link to="/products?filter=sale" className="red-link">
                                    Sale
                                </Link>

                                <span>|</span>
                                <Link to="/about" className="red-link">About Us</Link>
                                <Link to="/contact" className="red-link">Contact Us</Link>
                                <Link to="/customer-service" className="red-link">Customer Service</Link>
                            </nav>
                        )}

                        {/* Header Icons */}
                        <div className="header-icons">
                            {/* Mobile menu button */}
                            {isMobileView && (
                                <button
                                    className="icon mobile-menu-btn"
                                    onClick={toggleCategories}
                                >
                                    <i className="fas fa-bars"></i>
                                    <span className="icon-label">Menu</span>
                                </button>
                            )}

                            {/* Search */}
                            <button
                                className="icon"
                                onClick={() => navigate("/products")}
                            >
                                <i className="fas fa-search"></i>
                                <span className="icon-label">Search</span>
                            </button>

                            {/* Account */}
                            <button
                                className="icon"
                                onClick={() => {
                                    if (isLoggedIn) {
                                        navigate("/account");
                                    } else {
                                        navigate("/login");
                                    }
                                }}
                            >
                                <i className="fas fa-user"></i>
                                <span className="icon-label">
                                    {isLoggedIn ? "Account" : "Login"}
                                </span>
                            </button>

                            {/* Wishlist */}
                            <button className="icon" onClick={openWishlist}>
                                <i className="fas fa-heart"></i>
                                {wishCount > 0 && <span className="badge">{wishCount}</span>}
                                <span className="icon-label">Wishlist</span>
                            </button>

                            {/* Cart */}
                            <button className="icon" onClick={openCart}>
                                <i className="fas fa-shopping-bag"></i>
                                {cartCount > 0 && <span className="badge">{cartCount}</span>}
                                <span className="icon-label">Cart</span>
                            </button>
                        </div>
                    </div>
                </header>
                <Chatbot />
            </div>

            {/* Mobile Categories Dropdown - Rendered in main content, not header */}
            {isMobileView && isCategoriesOpen && (
                <div className="mobile-categories-overlay">
                    <div className="mobile-categories-menu" ref={dropdownRef}>
                        <div className="mobile-categories-header">
                            <h3>Categories</h3>
                            <button className="mobile-close-btn" onClick={toggleCategories}>
                                ×
                            </button>
                        </div>
                        <div className="mobile-categories-content">
                            {Object.keys(categories).map(category => (
                                <div
                                    key={category}
                                    className={`mobile-category-item ${activeCategory === category ? 'mobile-expanded' : ''}`}
                                    onClick={() => handleCategoryClick(category)}
                                >
                                    <div className="mobile-category-main">
                                        <span>{category}</span>
                                        <span className="arrow">{activeCategory === category ? '▲' : '▼'}</span>
                                    </div>

                                    {activeCategory === category && (
                                        <div className="mobile-subcategories">
                                            {Object.keys(categories[category]).map(group => (
                                                <div key={group} className="mobile-subcategory-group">
                                                    <h4>{group}</h4>
                                                    <ul>
                                                        {categories[category][group].map(subcategory => (
                                                            <li key={subcategory}>
                                                                <button
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        handleSubcategoryClick(subcategory);
                                                                    }}
                                                                >
                                                                    {subcategory}
                                                                </button>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Render child routes */}
            <Outlet />

            {/* Panels + Toasts */}
            <CartPanel />
            <WishlistPanel />
            <Toasts items={toasts} />
        </>
    );
};

export default Layout;