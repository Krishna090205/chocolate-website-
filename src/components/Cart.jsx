import React from 'react';
import './Cart.css';

function Cart({ cartItems, removeFromCart, clearCart, checkout }) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cartItems.map(item => (
              <li key={item.id} className="cart-item">
                <span>{item.name} (x{item.quantity})</span>
                <span>₹{(item.price * item.quantity)}</span>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <strong>Total: ₹{total.toFixed(2)}</strong>
          </div>
          <div className="cart-buttons">
            <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
            <button className="checkout-btn" onClick={checkout}>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
