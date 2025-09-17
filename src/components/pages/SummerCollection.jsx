import React from "react";
import productsData from "./data";
import CardItem from "./cartitem";

const SummerCollection = () => {
  const summer = (productsData || []).filter(
    (p) => p.category === "summer"
  );

  return (
    <div className="products-grid">
      {summer.length > 0 ? (
        summer.map((p) => (
          <CardItem
            key={p.id}
            product={p}
            onAddToCart={() => console.log("Add to cart", p.id)}
            onToggleWishlist={() => console.log("Toggle wishlist", p.id)}
            isWishlisted={false}
          />
        ))
      ) : (
        <p>No summer collection found.</p>
      )}
    </div>
  );
};

export default SummerCollection;
