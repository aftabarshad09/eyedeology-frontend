import { Routes, Route, Navigate } from "react-router-dom";
import React, { useState } from "react";

import Layout from "./components/layout";
import Home from "./components/pages/home";
import Cart from "./components/pages/cart";
import Wishlist from "./components/pages/wishlist";
import ContactUs from "./components/pages/contactus";
import AboutUs from "./components/pages/aboutus";
import CustomerService from "./components/pages/customerservice";
import FAQ from "./components/pages/FAQs";
import SizeGuide from "./components/pages/size";
import UserTerms from "./components/pages/userterm";
import PrivacySecurity from "./components/pages/privacy";

import Account from "./components/pages/profile";
import Checkout from "./components/pages/Checkout";

import Signup from './components/pages/signup';
import Login from './components/pages/login';
import ForgotPassword from './components/pages/forgetpassword';

import Products from "./components/pages/product";
import productsData from "./components/pages/data";

import { fetchProducts } from "./components/pages/apiproducts";
// no need: import { useShop } from './components/pages/shopcontext';

import AdminRoutes from "./components/seller/AdminRoutes";


// Category + other pages
// import Sunglasses from "./components/pages/Sunglasses";
// import Eyeglasses from "./components/pages/Eyeglasses";
// import NewArrivals from "./components/pages/NewArrivals";
// import SummerCollection from "./components/pages/SummerCollection";
// import SearchResults from "./components/pages/SearchResults";
import ProductDetail from "./components/pages/ProductDetail";
import TrackOrder from "./components/pages/TrackOrder";
import Orders from "./components/pages/Orders";


function App() {
  const [products] = useState(productsData);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    
    <Routes>
      {/* Main Layout */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="contact" element={<ContactUs />} />
        <Route path="about" element={<AboutUs />} />
        <Route path="customer-service" element={<CustomerService />} />
        <Route path="faqs" element={<FAQ />} />
        <Route path="size" element={<SizeGuide />} />
        <Route path="user-terms" element={<UserTerms />} />
        <Route path="privacy" element={<PrivacySecurity />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="account" element={<Account />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders" element={<Orders />} />
        <Route path="track-order" element={<TrackOrder />} />

        <Route
          path="product/:id"
          element={<ProductDetail products={products} />}
        />

      </Route>

      {/* Authentication Pages */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      <Route path="/forgot-password" element={<ForgotPassword />} />



      {/* Admin routes */}
        <Route path="/admin/*" element={<AdminRoutes />} />

    </Routes>
  );
}

export default App;

















// import Sunglasses from './components/pages/Sunglasses';
// import Eyeglasses from './components/pages/Eyeglasses';
// import NewArrivals from './components/pages/NewArrivals';
// import SummerCollection from './components/pages/SummerCollection';
// import ProductDetail from './components/pages/ProductDetail';

// import ContactUs from './components/pages/ContactUs';
// import Cart from './components/pages/Cart';
// import Wishlist from './components/pages/Wishlist';
// import SearchResults from './components/pages/SearchResults';
// import Account from './components/pages/Account';




{/* <Route path="sunglasses" element={<Sunglasses />} />
          <Route path="eyeglasses" element={<Eyeglasses />} />
          <Route path="new-arrivals" element={<NewArrivals />} />
          <Route path="summer-collection" element={<SummerCollection />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="cart" element={<Cart />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="account" element={<Account />} /> */}
