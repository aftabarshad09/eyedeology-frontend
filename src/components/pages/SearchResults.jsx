
import React from "react";
import CardItem from "./cartitem";   // ✅ corrected path

const SearchResults = ({ products, query }) => {
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="products-grid">
      {filtered.length > 0 ? (
        filtered.map((p) => (
          <CardItem
            key={p.id}
            product={p}
            onAddToCart={() => console.log("Add to cart", p.id)}
            onToggleWishlist={() => console.log("Toggle wishlist", p.id)}
            isWishlisted={false}
          />
        ))
      ) : (
        <p>No products found for "{query}".</p>
      )}
    </div>
  );
};

export default SearchResults;
