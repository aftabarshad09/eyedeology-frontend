import React from "react";
import productsData from "./data";
import CardItem from "./cartitem";

const Sunglasses = () => {
  const sunglasses = (productsData || []).filter(
    (p) => p.category === "sunglasses"
  );

  return (
    <div className="products-grid">
      {sunglasses.length > 0 ? (
        sunglasses.map((p) => (
          <CardItem
            key={p.id}
            product={p}
            onAddToCart={() => console.log("Add to cart", p.id)}
            onToggleWishlist={() => console.log("Toggle wishlist", p.id)}
            isWishlisted={false}
          />
        ))
      ) : (
        <p>No sunglasses found.</p>
      )}
    </div>
  );
};

export default Sunglasses;
