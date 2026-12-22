import React from 'react';

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

export default function Cart({ isOpen, items, onClose, onChangeQuantity, onRemove, onClear }) {
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <>
      <button className={`cart-backdrop ${isOpen ? 'is-visible' : ''}`} type="button" onClick={onClose} aria-label="Close shopping cart" tabIndex={isOpen ? 0 : -1} />
      <aside className={`cart-drawer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen} aria-label="Shopping cart">
        <div className="cart-header">
          <div>
            <span className="eyebrow">YOUR GOOD FINDS</span>
            <h2>Your bag <span>({itemCount})</span></h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close cart">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="empty-bag-icon" aria-hidden="true">♡</span>
            <h3>Your bag is taking a breather</h3>
            <p>Find something lovely to make it feel at home.</p>
            <button type="button" className="button button-dark" onClick={onClose}>Explore the collection</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt="" />
                  <div className="cart-item-info">
                    <span className="product-category">{item.category}</span>
                    <h3>{item.name}</h3>
                    <strong>{formatPrice(item.price)}</strong>
                    <div className="cart-item-actions">
                      <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                        <button type="button" onClick={() => onChangeQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}>−</button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => onChangeQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`}>+</button>
                      </div>
                      <button className="remove-button" type="button" onClick={() => onRemove(item.id)}>Remove</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <button className="clear-cart" type="button" onClick={onClear}>Clear bag</button>
              <div className="subtotal-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <p>Shipping and taxes calculated at checkout.</p>
              <button className="button button-dark checkout-button" type="button" onClick={() => window.alert('Thanks for shopping Cartify! Checkout is a demo.')}>
                Continue to checkout <span>{formatPrice(subtotal)}</span>
              </button>
              <button className="continue-shopping" type="button" onClick={onClose}>Continue exploring</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
