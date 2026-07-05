import React, { useState } from 'react';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [view, setView] = useState('landing'); // landing | products | cart | about

  return (
    <div className="app">
      {view === 'landing' && (
        <div className="landing-page">
          <div className="landing-overlay">
            <h1 className="landing-title">Paradise Nursery</h1>
            <p className="landing-tagline">
              Where Green Meets Serenity — bring nature home with our curated houseplants.
            </p>
            <div className="landing-buttons">
              <button className="get-started-btn" onClick={() => setView('products')}>
                Get Started
              </button>
              <button className="about-link-btn" onClick={() => setView('about')}>
                About Us
              </button>
            </div>
          </div>
        </div>
      )}

      {view === 'products' && (
        <ProductList
          onHomeClick={() => setView('landing')}
          onCartClick={() => setView('cart')}
        />
      )}

      {view === 'cart' && (
        <CartItem onContinueShopping={() => setView('products')} />
      )}

      {view === 'about' && <AboutUs onBack={() => setView('landing')} />}
    </div>
  );
}

export default App;
