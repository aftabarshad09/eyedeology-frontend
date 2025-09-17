// src/components/Categories.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../style/category.css";

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    // Navigate to products page with category as query parameter
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <div>
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by categories</h2>

          <div className="categories-grid">
            <div
              className="category-card"
              onClick={() => handleCategoryClick("Women")}
            >
              <div className="category-image women-image"></div>
              <span className="category-link">Women</span>
            </div>

            <div
              className="category-card"
              onClick={() => handleCategoryClick("Men")}
            >
              <div className="category-image men-image"></div>
              <span className="category-link">Men</span>
            </div>

            <div
              className="category-card"
              onClick={() => handleCategoryClick("Teens")}
            >
              <div className="category-image teens-image"></div>
              <span className="category-link">Teens</span>
            </div>

            <div
              className="category-card"
              onClick={() => handleCategoryClick("Kids")}
            >
              <div className="category-image kids-image"></div>
              <span className="category-link">Kids</span>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-container">
        <marquee
          behavior="scroll"
          direction="left"
          className="marquee-line"
          scrollamount="18"
        >
          sunglasses v necklaces v sunglasses v necklaces v sunglasses v
          sunglasses v necklaces v sunglasses v necklaces v sunglasses v
          sunglasses v necklaces v sunglasses v necklaces v sunglasses v
          sunglasses v necklaces v sunglasses v necklaces v sunglasses v
          sunglasses v necklaces v sunglasses v necklaces v
        </marquee>
        <marquee
          behavior="scroll"
          direction="right"
          className="marquee-line"
          scrollamount="18"
        >
          Rings v Bracelets v eyeglasses v Rings v Bracelets v
          Rings v Bracelets v eyeglasses v Rings v Bracelets v
          Rings v Bracelets v eyeglasses v Rings v Bracelets v
          Rings v Bracelets v eyeglasses v Rings v Bracelets v
          Rings v Bracelets v eyeglasses v
        </marquee>
      </div>
    </div>
  );
};

export default Categories;
