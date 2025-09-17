import React from "react";
import productsData from "./data";
import CardItem from "./cartitem";

const Eyeglasses = () => {
  const eyeglasses = (productsData || []).filter(
    (p) => p.category === "eyeglasses"
  );

  return (
    <div className="products-grid">
      {eyeglasses.length > 0 ? (
        eyeglasses.map((p) => (
          <CardItem
            key={p.id}
            product={p}
            onAddToCart={() => console.log("Add to cart", p.id)}
            onToggleWishlist={() => console.log("Toggle wishlist", p.id)}
            isWishlisted={false}
          />
        ))
      ) : (
        <p>No eyeglasses found.</p>
      )}
    </div>
  );
};

export default Eyeglasses;
