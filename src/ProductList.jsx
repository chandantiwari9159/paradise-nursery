import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=400&q=60', description: 'Removes toxins from the air.', price: 349 },
      { name: 'Areca Palm', image: 'https://images.unsplash.com/photo-1602923668104-8f9e03e77e18?auto=format&fit=crop&w=400&q=60', description: 'A tropical air purifier.', price: 499 },
      { name: 'Peace Lily', image: 'https://images.unsplash.com/photo-1620127252536-03bdfcb2eba0?auto=format&fit=crop&w=400&q=60', description: 'Elegant white blooms, cleans air.', price: 399 },
      { name: 'Boston Fern', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=60', description: 'Lush, feathery fronds.', price: 299 },
      { name: 'Spider Plant', image: 'https://images.unsplash.com/photo-1572686508918-6cff1c5cfb51?auto=format&fit=crop&w=400&q=60', description: 'Easy going and effective purifier.', price: 249 },
      { name: 'Rubber Plant', image: 'https://images.unsplash.com/photo-1509937528035-ad76254b0356?auto=format&fit=crop&w=400&q=60', description: 'Glossy leaves, low upkeep.', price: 449 },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?auto=format&fit=crop&w=400&q=60', description: 'Calming, fragrant purple blooms.', price: 299 },
      { name: 'Jasmine', image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=400&q=60', description: 'Sweet-smelling night bloomer.', price: 349 },
      { name: 'Rosemary', image: 'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?auto=format&fit=crop&w=400&q=60', description: 'Fragrant herb for kitchen & decor.', price: 199 },
      { name: 'Mint', image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=400&q=60', description: 'Fresh scent, easy to grow.', price: 149 },
      { name: 'Lemon Balm', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=400&q=60', description: 'Citrusy fragrance, easy care.', price: 179 },
      { name: 'Basil', image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=400&q=60', description: 'Aromatic herb, great for cooking.', price: 129 },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      { name: 'ZZ Plant', image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=400&q=60', description: 'Thrives on neglect.', price: 399 },
      { name: 'Pothos', image: 'https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b0a?auto=format&fit=crop&w=400&q=60', description: 'Trailing vines, near indestructible.', price: 199 },
      { name: 'Cast Iron Plant', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=60', description: 'Tough as its name suggests.', price: 349 },
      { name: 'Succulent Mix', image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=400&q=60', description: 'Assorted low-water succulents.', price: 249 },
      { name: 'Aloe Vera', image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=400&q=60', description: 'Healing gel, minimal care.', price: 179 },
      { name: 'Cactus', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=60', description: 'Classic desert dweller.', price: 149 },
    ],
  },
];

function ProductList({ onHomeClick, onCartClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [addedItems, setAddedItems] = useState({});

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedItems((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div className="product-list-page">
      <nav className="navbar">
        <div className="nav-brand" onClick={onHomeClick}>🌿 Paradise Nursery</div>
        <div className="nav-links">
          <span onClick={onHomeClick}>Home</span>
          <span className="active">Plants</span>
          <span onClick={onCartClick}>Cart</span>
        </div>
        <div className="cart-icon" onClick={onCartClick}>
          🛒
          <span className="cart-count">{totalCartItems}</span>
        </div>
      </nav>

      <h1 className="page-title">Our Plants</h1>

      {plantsArray.map((category) => (
        <div key={category.category} className="category-section">
          <h2 className="category-title">{category.category}</h2>
          <div className="plant-grid">
            {category.plants.map((plant) => (
              <div key={plant.name} className="plant-card">
                <img src={plant.image} alt={plant.name} className="plant-thumb" />
                <h3>{plant.name}</h3>
                <p className="plant-desc">{plant.description}</p>
                <p className="plant-price">₹{plant.price}</p>
                <button
                  className="add-to-cart-btn"
                  disabled={!!addedItems[plant.name]}
                  onClick={() => handleAddToCart(plant)}
                >
                  {addedItems[plant.name] ? 'Added' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
