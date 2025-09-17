// src/api/apiproducts.js
const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8000/api/v1";

function appendMulti(sp, key, arr) {
  if (Array.isArray(arr) && arr.length > 0) {
    arr.forEach((v) => {
      if (v) sp.append(key, v);
    });
  }
}

export async function fetchProducts(params = {}) {
  const {
    page = 1,
    limit = 12,
    q,
    size = [],
    gender = [],
    collection = [],
    type = [],
    color = [],
    category = [],
    sort = "popular",
    min,
    max,
    filter
  } = params;

  const sp = new URLSearchParams();
  sp.set("page", String(page));
  sp.set("size", String(limit)); // Backend expects 'size' not 'limit'
  
  if (q) sp.set("q", q);
  if (sort) sp.set("sort", sort);
  if (min != null) sp.set("min_price", String(min));
  if (max != null) sp.set("max_price", String(max));
    if (filter) sp.set("filter", filter);

  // Use the correct parameter names that the backend expects
  appendMulti(sp, "size_filter", size);
  appendMulti(sp, "gender", gender);
  appendMulti(sp, "collection", collection);
  appendMulti(sp, "type_filter", type);
  appendMulti(sp, "color", color);
  appendMulti(sp, "category", category);

  const url = `${API_BASE}/products?${sp.toString()}`;
  
  try {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Products fetch failed: ${res.status} ${txt}`);
    }

    return res.json(); // -> { items, total }
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}

export async function fetchProductById(productId) {
  const url = `${API_BASE}/products/${productId}`;
  
  try {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Product fetch failed: ${res.status} ${txt}`);
    }

    return res.json(); // -> ProductOut
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}