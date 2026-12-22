import React from 'react';

export default function Navbar({ cartCount, onOpenCart }) {
  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Cartify home">
          <span className="brand-mark" aria-hidden="true">c</span>
          <span>cartify<span className="brand-period">.</span></span>
        </a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
        </div>
        <button className="nav-cart" type="button" onClick={onOpenCart} aria-label={`Open shopping cart, ${cartCount} items`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6M10 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm7 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" /></svg>
          <span className="cart-label">Cart</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </nav>
    </header>
  );
}
