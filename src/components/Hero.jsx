import React from 'react';

export default function Hero() {
  return (
    <section className="hero page-shell" id="home">
      <div className="hero-copy">
        <span className="eyebrow"><span className="eyebrow-dot" /> GOOD THINGS, WELL FOUND</span>
        
      


        <h1>Everyday things.<br /><span>Extraordinary</span> living.</h1>
        <p>Thoughtful finds for the way you live. Discover little upgrades that make every day feel a bit more like yours.</p>
        <h2>Welcome to Cartify!</h2>
        <p>
          Discover your favorite products
          and enjoy a simple shopping experience.
        </p>
        <a className="button button-dark hero-button" href="#products">
          Explore the collection
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
        </a>
        <div className="hero-note">
          <div className="avatar-stack" aria-hidden="true"><span>J</span><span>M</span><span>A</span><span>S</span></div>
          <span>Loved by <strong>2,400+</strong> happy homes</span>
        </div>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90" alt="Warm, thoughtfully styled living room" />
        <div className="hero-caption">
          <span className="caption-icon" aria-hidden="true">✳</span>
          <span><strong>Made for your everyday</strong><small>Little details, big difference.</small></span>
        </div>
        <div className="hero-image-index">01 <span /> 04</div>
      </div>
      <div className="hero-decoration" aria-hidden="true">✳</div>
    </section>
  );
}
