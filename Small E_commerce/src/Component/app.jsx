import React, { useState } from 'react';
import Products from './components/Products';
import Header from './components/Header';

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div>
      <Header cartCount={cartItems.length} />
      <Products onAddToCart={handleAddToCart} />
    </div>
  );
};

export default App;
