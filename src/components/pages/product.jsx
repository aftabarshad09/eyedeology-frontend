// src/components/Products.jsx
import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import ProductCard from "../pages/productcard";
import { fetchProducts } from "../pages/apiproducts";
import Footer from "../pages/footer"; 
import "../style/product.css";

/* OPTIONS */
const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL"];
const GENDER_OPTIONS = ["men", "women", "kids", "unisex"];
const COLLECTION_OPTIONS = ["summer", "winter", "all"];
const CATEGORY_OPTIONS = ["Sunglasses", "Eyeglasses", "Rings", "Earrings", "Bracelets", "Necklaces"];
const SUB_CATEGORY_OPTIONS = ["Men", "Women", "Kids", "Unisex"];
const COLOR_OPTIONS = [
  { label: "Black", value: "#000000" },
  { label: "Tortoise", value: "#8B6D5C" },
  { label: "Gold", value: "#D4AF37" },
  { label: "Silver", value: "#C0C0C0" },
  { label: "Blue", value: "#1E90FF" },
  { label: "Red", value: "#FF4C4C" },
  { label: "Rose Gold", value: "#B76E79" },
  { label: "White", value: "#FFFFFF" },
  { label: "Green", value: "#228B22" },
  { label: "Purple", value: "#9370DB" },
];
const PAGE_SIZES = [12, 24, 48];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Get category, subcategory, and filter from URL if present
  const urlCategory = searchParams.get('category');
  const urlSubCategory = searchParams.get('subcategory');
  const urlFilter = searchParams.get('filter');

  // --- state ---
  const init = (key, fallback) =>
    searchParams.getAll(key)?.length ? searchParams.getAll(key) : fallback;

  const [sizes, setSizes] = useState(init("size", []));
  const [genders, setGenders] = useState(init("gender", []));
  const [collections, setCollections] = useState(init("collection", []));
  // Initialize categories with URL category if present
  const [categories, setCategories] = useState(
    urlCategory ? [urlCategory] : init("category", [])
  );
  // Initialize subcategories with URL subcategory if present
  const [subCategories, setSubCategories] = useState(
    urlSubCategory ? [urlSubCategory] : init("subcategory", [])
  );
  const [colors, setColors] = useState(init("color", []));
  const [minPrice, setMinPrice] = useState(Number(searchParams.get("min") || 0));
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get("max") || 0));
  const [page, setPage] = useState(Number(searchParams.get("page") || 1));
  const [limit, setLimit] = useState(Number(searchParams.get("limit") || PAGE_SIZES[0]));
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [sort, setSort] = useState(searchParams.get("sort") || "popular");
  const [activeFilter, setActiveFilter] = useState(urlFilter || "");
  const [showFilters, setShowFilters] = useState(false); // Filters hidden by default

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");

  // Update categories when URL changes
  useEffect(() => {
    if (urlCategory && !categories.includes(urlCategory)) {
      setCategories([urlCategory]);
      setPage(1);
    }
  }, [urlCategory]);

  // Update subcategories when URL changes
  useEffect(() => {
    if (urlSubCategory && !subCategories.includes(urlSubCategory)) {
      setSubCategories([urlSubCategory]);
      setPage(1);
    }
  }, [urlSubCategory]);

  // Update filter when URL changes
  useEffect(() => {
    if (urlFilter && activeFilter !== urlFilter) {
      setActiveFilter(urlFilter);
      setPage(1);
    }
  }, [urlFilter]);

  // --- debounce search ---
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 350);
    return () => clearTimeout(t);
  }, [query]);

  // --- sync state -> URL ---
  useEffect(() => {
    const sp = new URLSearchParams();
    sizes.forEach(v => sp.append("size", v));
    genders.forEach(v => sp.append("gender", v));
    collections.forEach(v => sp.append("collection", v));
    categories.forEach(v => sp.append("category", v));
    subCategories.forEach(v => sp.append("subcategory", v));
    colors.forEach(v => sp.append("color", v));
    if (debouncedQuery) sp.set("q", debouncedQuery);
    if (sort) sp.set("sort", sort);
    if (minPrice) sp.set("min", String(minPrice));
    if (maxPrice) sp.set("max", String(maxPrice));
    if (activeFilter) sp.set("filter", activeFilter);
    sp.set("page", String(page));
    sp.set("limit", String(limit));
    setSearchParams(sp, { replace: true });
  }, [
    sizes, genders, collections, categories, subCategories, colors,
    debouncedQuery, sort, page, limit, minPrice, maxPrice, activeFilter, setSearchParams
  ]);

  // --- fetch products ---
  useEffect(() => {
    let cancelled = false;
    async function go() {
      try {
        setLoading(true);
        setError("");
        const { items: fetched, total: t } = await fetchProducts({
          page, 
          limit, 
          size: sizes, 
          gender: genders,
          collection: collections, 
          category: categories, 
          subcategory: subCategories,
          color: colors,
          q: debouncedQuery, 
          sort,
          min: minPrice || undefined, 
          max: maxPrice || undefined,
          filter: activeFilter || undefined
        });
        if (!cancelled) {
          setItems(fetched);
          setTotal(t || 0);
        }
      } catch (e) {
        if (!cancelled) {
          console.error("Fetch error:", e);
          setError(e?.message || "Failed to load products. Please try again.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    go();
    return () => { cancelled = true; };
  }, [page, limit, sizes, genders, collections, categories, subCategories, colors, debouncedQuery, sort, minPrice, maxPrice, activeFilter]);

  const pageCount = Math.max(1, Math.ceil((total || 0) / limit));

  const toggleMulti = (value, arr, setArr) => {
    if (arr.includes(value)) setArr(arr.filter(v => v !== value));
    else setArr([...arr, value]);
    setPage(1);
  };

  const handleFilterChange = (filterType) => {
    if (activeFilter === filterType) {
      setActiveFilter(""); // Toggle off if already active
    } else {
      setActiveFilter(filterType); // Set new filter
    }
    setPage(1);
  };

  const clearAll = () => {
    setSizes([]); 
    setGenders([]); 
    setCollections([]); 
    setCategories([]);
    setSubCategories([]);
    setColors([]); 
    setQuery(""); 
    setMinPrice(0); 
    setMaxPrice(0);
    setSort("popular"); 
    setLimit(PAGE_SIZES[0]); 
    setPage(1);
    setActiveFilter("");
  };

  const renderPageNumbers = () => {
    const nums = [];
    const show = (n) => nums.push(
      <button
        key={`p${n}`}
        className={`pg-btn ${n === page ? "active" : ""}`}
        onClick={() => setPage(n)}
        aria-current={n === page ? "page" : undefined}
      >
        {n}
      </button>
    );
    const addEllipsis = (k) => nums.push(<span key={k} className="pg-ellipsis">…</span>);

    if (pageCount <= 9) {
      for (let i = 1; i <= pageCount; i++) show(i);
    } else {
      show(1); show(2);
      if (page > 5) addEllipsis("e1");
      const start = Math.max(3, page - 1);
      const end = Math.min(pageCount - 2, page + 1);
      for (let i = start; i <= end; i++) show(i);
      if (page < pageCount - 4) addEllipsis("e2");
      show(pageCount - 1); show(pageCount);
    }
    return nums;
  };

  return (
    <div>
      <div className="prod-page">
        {/* Header Section with Search and Filter Toggle */}
        <div className="products-header">
          <div className="search-container">
            <div className="search-wrap">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search products, keywords, brand..."
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              />
              <button className="clear-search" onClick={() => setQuery("")}>
                <i className="fas fa-times-circle"></i>
              </button>
            </div>
          </div>
          
          <div className="header-controls">
            <div className="results-sort">
              <span>Sort by: </span>
              <select 
                value={sort} 
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
              >
                <option value="popular">Most Popular</option>
                <option value="rating_desc">Top Rated</option>
                <option value="price_asc">Price: Low → High</option>
                <option value="price_desc">Price: High → Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
            
            <button 
              className="filter-toggle-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              <i className={`fas ${showFilters ? 'fa-times' : 'fa-filter'}`}></i>
              {showFilters ? 'Hide Filters' : 'Show Filters'}
              {(sizes.length > 0 || genders.length > 0 || collections.length > 0 || 
                categories.length > 0 || subCategories.length > 0 || colors.length > 0 || 
                minPrice > 0 || maxPrice > 0 || activeFilter) && (
                <span className="filter-indicator"></span>
              )}
            </button>
          </div>
        </div>

        {/* Filters Panel (Hidden by default) */}
        <section className={`prod-filters ${showFilters ? 'visible' : 'hidden'}`}>
          <div className="filters-left">
            {/* Main Category */}
            <div className="filter-group">
              <span className="fg-title">Product Category</span>
              <div className="category-list">
                {CATEGORY_OPTIONS.map(c => (
                  <button 
                    key={c} 
                    className={`cat-pill ${categories.includes(c) ? 'active' : ''}`} 
                    onClick={() => toggleMulti(c, categories, setCategories)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub Category (Gender/Audience) */}
            <div className="filter-group">
              <span className="fg-title">For</span>
              <div className="checkbox-row">
                {SUB_CATEGORY_OPTIONS.map(s => (
                  <label key={s} className="chk">
                    <input 
                      type="checkbox" 
                      checked={subCategories.includes(s)} 
                      onChange={() => toggleMulti(s, subCategories, setSubCategories)} 
                    />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="filter-group">
              <span className="fg-title">Size</span>
              <div className="checkbox-row">
                {SIZE_OPTIONS.map(s => (
                  <label key={s} className="chk">
                    <input 
                      type="checkbox" 
                      checked={sizes.includes(s)} 
                      onChange={() => toggleMulti(s, sizes, setSizes)} 
                    />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="filters-center">
            {/* Color */}
            <div className="filter-group">
              <span className="fg-title">Color</span>
              <div className="color-row">
                {COLOR_OPTIONS.map(c => (
                  <button
                    key={c.value}
                    className={`color-swatch ${colors.includes(c.value) ? 'active' : ''}`}
                    title={c.label}
                    onClick={() => toggleMulti(c.value, colors, setColors)}
                    style={{ background: c.value }}
                  />
                ))}
              </div>
            </div>

            {/* Collection */}
            <div className="filter-group">
              <span className="fg-title">Collection</span>
              <div className="checkbox-grid">
                {COLLECTION_OPTIONS.map(c => (
                  <label key={c} className="chk">
                    <input 
                      type="checkbox" 
                      checked={collections.includes(c)} 
                      onChange={() => toggleMulti(c, collections, setCollections)} 
                    />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="filters-right">
            {/* Special Filters */}
            <div className="filter-group">
              <span className="fg-title">Special Filters</span>
              <div className="filter-buttons">
                <button 
                  className={`filter-btn ${activeFilter === "sale" ? "active" : ""}`}
                  onClick={() => handleFilterChange("sale")}
                >
                  <i className="fas fa-tag"></i> Sale Items
                </button>
              </div>
            </div>

            {/* Price */}
            <div className="filter-group">
              <span className="fg-title">Price Range ($)</span>
              <div className="price-range">
                <input 
                  type="number" 
                  min={0} 
                  placeholder="Min" 
                  value={minPrice || ""} 
                  onChange={(e) => setMinPrice(Number(e.target.value || 0))} 
                />
                <span>—</span>
                <input 
                  type="number" 
                  min={0} 
                  placeholder="Max" 
                  value={maxPrice || ""} 
                  onChange={(e) => setMaxPrice(Number(e.target.value || 0))} 
                />
              </div>
              <button 
                className="clear-btn small" 
                onClick={() => { setMinPrice(0); setMaxPrice(0); }}
              >
                Reset Price
              </button>
            </div>

            {/* Items per page */}
            <div className="filter-group">
              <div className="sort-row">
                <label>
                  Show:
                  <select 
                    value={limit} 
                    onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}
                  >
                    {PAGE_SIZES.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              </div>
            </div>

            <div className="filter-group">
              <button className="clear-btn full-width" onClick={clearAll}>
                <i className="fas fa-broom"></i> Clear All Filters
              </button>
              <div className="summary-row">
                <div className="count">{total} product{total !== 1 ? "s" : ""} found</div>
                {(categories.length > 0 || subCategories.length > 0 || activeFilter) && (
                  <div className="active-filter">
                    Filtered by: {[
                      ...categories, 
                      ...subCategories, 
                      activeFilter === "sale" ? "Sale Items" : ""
                    ].filter(Boolean).join(", ")}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="prod-results">
          {loading && (
            <div className="grid">
              {Array.from({ length: Math.min(limit, 12) }).map((_, i) => (
                <div key={i} className="skeleton-card"></div>
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="error-box">
              <i className="fas fa-exclamation-triangle"></i> {error}
            </div>
          )}

          {!loading && !error && items?.length === 0 && (
            <div className="empty-state">
              <img src="https://illustrations.popsy.co/gray/searching.svg" alt="No results" />
              <h3>No products found</h3>
              <p>Try adjusting your filters or search terms.</p>
              <button className="clear-btn" onClick={clearAll}>
                Clear All Filters
              </button>
            </div>
          )}

          {!loading && !error && items?.length > 0 && (
            <>
              <div className="results-header">
                <h2>
                  {activeFilter === "sale" ? "Sale Products" : "Products"} ({total})
                  {activeFilter && (
                    <button 
                      className="clear-filter-btn"
                      onClick={() => setActiveFilter("")}
                    >
                      Clear Filter <i className="fas fa-times"></i>
                    </button>
                  )}
                </h2>
              </div>

              <div className="grid">
                {items.map(p => (
                  <div key={p.id} onClick={() => navigate(`/product/${p.id}`)}>
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>

              <div className="pagination">
                <button 
                  className="pg-btn" 
                  onClick={() => setPage(n => Math.max(1, n - 1))} 
                  disabled={page <= 1}
                >
                  <i className="fas fa-chevron-left"></i> Prev
                </button>
                {renderPageNumbers()}
                <button 
                  className="pg-btn" 
                  onClick={() => setPage(n => Math.min(pageCount, n + 1))} 
                  disabled={page >= pageCount}
                >
                  Next <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            </>
          )}
        </section>
      </div>
      <Footer />
    </div>
  );
}