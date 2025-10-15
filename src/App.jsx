import React, { useState } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import SearchBar from './components/SearchBar';
import OrderHistory from './components/OrderHistory';
import { products } from './data/products';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [view, setView] = useState('home'); // home, search, cart, history

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const checkout = () => {
    if (cartItems.length > 0) {
      // Save order to history
      const order = {
        id: Date.now(),
        items: cartItems,
        total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
        date: new Date().toISOString()
      };
      const history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
      history.push(order);
      localStorage.setItem('orderHistory', JSON.stringify(history));
      setCartItems([]);
      alert('Order placed successfully!');
    }
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <>
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <ProductList products={filteredProducts} addToCart={addToCart} />
          </>
        );
      case 'search':
        return (
          <div className="page">
            <h2>Search Products</h2>
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <ProductList products={filteredProducts} addToCart={addToCart} />
          </div>
        );
      case 'cart':
        return (
          <div className="page">
            <Cart cartItems={cartItems} removeFromCart={removeFromCart} clearCart={clearCart} checkout={checkout} />
          </div>
        );
      case 'history':
        return (
          <div className="page">
            <OrderHistory />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="site-title">🍫 Choco Legacy!</h1>
          <p className="site-subtitle">Premium Chocolate Delights</p>
          <nav className="nav">
            <button onClick={() => setView('home')} className={view === 'home' ? 'active' : ''}>Home</button>
            <button onClick={() => setView('search')} className={view === 'search' ? 'active' : ''}>Search</button>
            <button onClick={() => setView('cart')} className={view === 'cart' ? 'active' : ''}>Cart ({cartItems.length})</button>
            <button onClick={() => setView('history')} className={view === 'history' ? 'active' : ''}>History</button>
          </nav>
        </div>
      </header>
      <main className="app-main">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
