// src/pages/shopcontext.jsx
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);

export default function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // ✅ Counts
  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + (item.quantity || 1), 0),
    [cart]
  );
  const wishCount = useMemo(() => wishlist.length, [wishlist]);

  // ✅ Auth headers
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  };// ✅ Normalize product for consistent shape
const normalizeProduct = (p) => {
  return {
    ...p,
    id: p.id || p.product_id,
    name:
      p.name ||
      p.product_name ||
      p.title ||
      p.product_title ||
      p.product?.name ||
      p.product?.product_name ||
      "Product",
    price: Number(
      p.price ||
        p.product_price ||
        p.unit_price ||
        p.cost ||
        p.product?.price ||
        p.product?.product_price ||
        0
    ),
    images:
      p.images && Array.isArray(p.images) && p.images.length > 0
        ? p.images
        : p.product?.images?.length
        ? p.product.images
        : [
            p.image_url ||
              p.product_image ||
              p.thumbnail ||
              p.product?.image_url ||
              "/placeholder.jpg",
          ],
    colors: p.colors || p.product?.colors || [],
    sizes: p.sizes || p.product?.sizes || [],
    rating: p.rating || p.product?.rating || null,
    created_at: p.created_at || p.product?.created_at || null,
    stock: p.stock || p.product?.stock || 0,
  };
};

// ✅ Fetch cart from API
const fetchCart = async () => {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/v1/cart/", {
      headers: getAuthHeaders(),
    });

    if (res.status === 401) {
      setCart([]);
      return;
    }
    if (!res.ok) throw new Error("Failed to fetch cart");

    const data = await res.json();

    const needsProductDetails = data.some(
      (item) =>
        (item.product_name === null || item.product_price === null) &&
        item.product_id
    );

    if (needsProductDetails) {
      // Fetch missing product details
      const productDetailsPromises = data.map(async (item) => {
        if (item.product_id) {
          try {
            const productRes = await fetch(
              `http://127.0.0.1:8000/api/v1/products/${item.product_id}`,
              { headers: getAuthHeaders() }
            );
            if (productRes.ok) {
              const productData = await productRes.json();
              return { ...item, product: productData };
            }
          } catch {
            return item;
          }
        }
        return item;
      });

      const dataWithProducts = await Promise.all(productDetailsPromises);
      const processed = dataWithProducts.map((item) => ({
        id: item.id,
        quantity: item.quantity || 1,
        product: normalizeProduct(item.product || item),
      }));

      setCart(processed);
    } else {
      // Use existing API data
      const processed = data.map((item) => ({
        id: item.id,
        quantity: item.quantity || 1,
        product: normalizeProduct(item.product || item),
      }));
      setCart(processed);
    }
  } catch {
    setCart([]);
  }
};


  // ✅ Fetch wishlist
  const fetchWishlist = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/v1/wishlist/", {
        headers: getAuthHeaders(),
      });

      if (res.status === 401) {
        setWishlist([]);
        return;
      }
      if (!res.ok) throw new Error("Failed to fetch wishlist");

      const data = await res.json();

      const processed = data.map((item) => ({
        id: item.id,
        product: normalizeProduct(item.product || item),
      }));

      setWishlist(processed);
    } catch (err) {
      console.error("Wishlist fetch error:", err);
      setWishlist([]);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      fetchCart();
      fetchWishlist();
    }
  }, []);

  // ✅ Toasts
  const showToast = (message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  };

  // ✅ Cart actions
  const addToCart = async (product, quantity = 1) => {
    try {
      const norm = normalizeProduct(product);

      const res = await fetch("http://127.0.0.1:8000/api/v1/cart/", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ product_id: norm.id, quantity }),
      });

      if (res.status === 401) {
        showToast("Please login to add to cart", "error");
        return false;
      }
      if (!res.ok) throw new Error("Failed to add to cart");

      await fetchCart();
      showToast("Added to cart 🛒");
      return true;
    } catch (err) {
      console.error("Add to cart error:", err);
      showToast("Failed to add to cart", "error");
      return false;
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/v1/cart/${cartItemId}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      if (!res.ok) throw new Error("Failed to remove from cart");

      await fetchCart();
      showToast("Removed from cart", "info");
    } catch (err) {
      console.error("Remove from cart error:", err);
      showToast("Failed to remove item", "error");
    }
  };
  const changeQty = async (cartItemId, delta) => {
    try {
      const item = cart.find((c) => c.id === cartItemId);
      if (!item) return;

      const newQty = item.quantity + delta;

      if (newQty < 1) {
        // remove completely
        await removeFromCart(cartItemId);
        showToast("Removed from cart", "info");
        return;
      }

      // Instead of showing double toast, handle silently here
      // Remove old entry without toast
      await fetch(`http://127.0.0.1:8000/api/v1/cart/${cartItemId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      // Add updated quantity silently
      await fetch("http://127.0.0.1:8000/api/v1/cart/", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ product_id: item.product.id, quantity: newQty }),
      });

      // Refresh cart
      await fetchCart();

      // ✅ Single toast: choose based on delta
      if (delta > 0) {
        showToast("Quantity increased 🛒");
      } else {
        showToast("Quantity decreased 🛒");
      }
    } catch (err) {
      console.error("Change quantity error:", err);
      showToast("Failed to update quantity", "error");
    }
  };

  // ✅ Wishlist actions
  const toggleWishlist = async (product) => {
    try {
      const norm = normalizeProduct(product);
      const exists = wishlist.some((w) => w.product.id === norm.id);

      if (exists) {
        const wishlistItem = wishlist.find((w) => w.product.id === norm.id);
        await removeFromWishlist(wishlistItem.id);
      } else {
        await addToWishlist(norm);
      }
    } catch (err) {
      console.error("Toggle wishlist error:", err);
    }
  };

  const addToWishlist = async (product) => {
    try {
      const norm = normalizeProduct(product);

      const res = await fetch("http://127.0.0.1:8000/api/v1/wishlist/add", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ product_id: norm.id }),
      });

      if (res.status === 401) {
        showToast("Please login to add to wishlist", "error");
        return false;
      }
      if (!res.ok) throw new Error("Failed to add to wishlist");

      await fetchWishlist();
      showToast("Added to wishlist ❤️");
      return true;
    } catch (err) {
      console.error("Add to wishlist error:", err);
      showToast("Failed to add to wishlist", "error");
      return false;
    }
  };

  const removeFromWishlist = async (wishlistItemId) => {
    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/v1/wishlist/${wishlistItemId}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      if (!res.ok) throw new Error("Failed to remove from wishlist");

      await fetchWishlist();
      showToast("Removed from wishlist 🤍");
    } catch (err) {
      console.error("Remove from wishlist error:", err);
      showToast("Failed to remove from wishlist", "error");
    }
  };

  const moveWishlistToCart = async (wishlistItemId) => {
    try {
      const item = wishlist.find((w) => w.id === wishlistItemId);
      if (!item) return;

      const addedToCart = await addToCart(item.product, 1);
      if (addedToCart) {
        await removeFromWishlist(wishlistItemId);
      }
    } catch (err) {
      console.error("Move to cart error:", err);
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.product.id === productId);
  };

  // ✅ Totals
  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) =>
          sum + (Number(item.product.price) || 0) * (item.quantity || 1),
        0
      ),
    [cart]
  );
  const taxRate = 0.08;
  const shipping = subtotal > 200 ? 0 : cart.length ? 7.99 : 0;
  const tax = +(subtotal * taxRate).toFixed(2);
  const total = +(subtotal + tax + shipping).toFixed(2);

  const value = {
    cart,
    wishlist,
    isCartOpen,
    isWishlistOpen,
    toasts,
    cartCount,
    wishCount,
    addToCart,
    removeFromCart,
    changeQty,
    toggleWishlist,
    removeFromWishlist,
    moveWishlistToCart,
    isInWishlist,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    openWishlist: () => setWishlistOpen(true),
    closeWishlist: () => setWishlistOpen(false),
    subtotal,
    tax,
    shipping,
    total,
    showToast,
    dismissToast: (id) => setToasts((t) => t.filter((x) => x.id !== id)),
    fetchCart,
    fetchWishlist,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}