import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className={`product-badge ${product.badge === 'New' ? 'badge-new' : ''}`}>{product.badge}</span>}
        <button className="quick-add" type="button" onClick={() => onAddToCart(product)} aria-label={`Add ${product.name} to cart`}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg>
        </button>
      </div>
      <div className="product-details">
        <div className="product-heading">
          <h3>{product.name}</h3>
          <span className="product-price">${product.price.toFixed(2)}</span>
        </div>
        <span className="product-category">{product.category}</span>
        <p>{product.description}</p>
        <button className="add-button" type="button" onClick={() => onAddToCart(product)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg>
          Add to bag
        </button>
      </div>
    </article>
  );
}
