import React from "react";
import productsData from "./data";
import CardItem from "./cartitem";

const NewArrivals = () => {
  const newArrivals = (productsData || []).filter(
    (p) => p.category === "new"
  );

  return (
    <div className="products-grid">
      {newArrivals.length > 0 ? (
        newArrivals.map((p) => (
          <CardItem
            key={p.id}
            product={p}
            onAddToCart={() => console.log("Add to cart", p.id)}
            onToggleWishlist={() => console.log("Toggle wishlist", p.id)}
            isWishlisted={false}
          />
        ))
      ) : (
        <p>No new arrivals found.</p>
      )}
    </div>
  );
};

export default NewArrivals;
