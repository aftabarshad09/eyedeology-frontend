import React, { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import '../style/home.css';

import Categories from '../pages/category';
import ProductList from '../pages/productlist';
import PromoSection from '../pages/promotion';
import Advertise from '../pages/advertise';
import Footer from '../pages/footer';
import Dashboard from '../seller/Dashboard';
import WheelServices from '../pages/wheel';

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const productListRef = useRef(null);


  // 👇 scroll into ProductList when state matches
  useEffect(() => {
    if (location.state?.scrollTo === "productlist" && productListRef.current) {
      productListRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.state]);

  return (
    <div>
      <section className="hero">
        {/* Particle animation elements */}
        <div className="particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>

        <div className="hero-contentt">
          <h1>Vision with Personality</h1>
          <p>Make every look a unique expression of yourself with our vibrant, colorful styles!</p>
          <button type='submit' onClick={() => navigate('/products', { state: { scrollTo: "productlist" } })}>
            Shop with Us
          </button>
        </div>
      </section>

      <Categories />

      {/* 👇 attach ref here */}
      <div ref={productListRef}>
        <ProductList />
      </div>
      {/* 
      <Advertise /> */}\
      < WheelServices />
      <PromoSection />
      {/* <Dashboard /> */}
      <Footer />
    </div>
  );
};

export default Home;