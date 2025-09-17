import React from 'react';
import '../style/promotion.css';
import { useNavigate } from "react-router-dom";

const PromoSection = () => {

   const navigate = useNavigate();
  
    const handleCategoryClick = () => {
      // Navigate to products page with category as query parameter
      navigate(`/products`);
    };
  return (
    <div className="promo-container">
      {/* Kids Section */}
      <section className="promo-section kids-section">
        <div className="promo-content">
          <h2>Where Style Meets Fun!</h2>
          <p>Discover frames designed for kids to shine in their own unique way.</p>
          <a href="#" className="promo-button1" onClick={() => handleCategoryClick()}>Shop Now</a>
        </div>
      </section>

      {/* Self-Care Section */}
      <section className="promo-section selfcare-section">
        <div className="promo-content">
          <h2>Go Big on Self-Care</h2>
          <p>It's time to treat yourself. Find your favorite Eyedeology frame and try them on virtually.</p>
          <a href="#" className="promo-button2" onClick={() => handleCategoryClick()}>Shop Now</a>
        </div>
      </section>
    </div>
  );
};

export default PromoSection;