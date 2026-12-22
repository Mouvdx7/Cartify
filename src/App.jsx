import React, { useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import SearchBar from './components/SearchBar.jsx';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';
import { products } from './data/products.js';
import './App.css';

export default function App() {
  const [search, setSearch] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => product.name.toLowerCase().includes(query));
  }, [search]);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  function addToCart(product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);
      if (existingItem) {
        return currentItems.map((item) => (
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ));
      }
      return [...currentItems, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(productId, amount) {
    setCartItems((currentItems) => currentItems.map((item) => (
      item.id === productId ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
    )));
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }

  return (
    <>
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <section className="collection-section page-shell" id="products">
          <div className="collection-topline">
            <span className="eyebrow">THE CARTIFY EDIT</span>
            <span className="collection-note">A few things we think you’ll love <span aria-hidden="true">↘</span></span>
          </div>
          <div className="collection-heading">
            <div>
              <h2>Find your <span>everyday</span></h2>
              <p>Well-made pieces for a life well lived.</p>
            </div>
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="results-line" aria-live="polite">
            <span>{search ? `${filteredProducts.length} ${filteredProducts.length === 1 ? 'result' : 'results'} for “${search}”` : 'Curated for you'}</span>
            <span>{filteredProducts.length} pieces</span>
          </div>
          <ProductList products={filteredProducts} onAddToCart={addToCart} />
        </section>
        <section className="newsletter page-shell">
          <div><span className="eyebrow">A LITTLE NOTE FROM US</span><h2>Good things, straight to your inbox.</h2><p>Get first dibs on new finds and a little inspiration for your everyday.</p></div>
          <a className="newsletter-link" href="mailto:hello@cartify.example">Say hello <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer className="site-footer page-shell">
        <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">c</span><span>cartify<span className="brand-period">.</span></span></a>
        <span>Thoughtful finds for everyday living.</span>
        <span>© 2025 Cartify Studio</span>
      </footer>
      <Cart
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onRemove={removeFromCart}
        onClear={() => setCartItems([])}
      />
    </>
  );
}
