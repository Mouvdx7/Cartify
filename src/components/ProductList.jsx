import React from 'react';
import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="empty-search">
        <span aria-hidden="true">⌕</span>
        <h3>No finds this time</h3>
        <p>Try another search — your next favorite might be just a word away.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
