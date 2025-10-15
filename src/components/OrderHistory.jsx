import React, { useState, useEffect } from 'react';
import './OrderHistory.css';

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    setOrders(history);
  }, []);

  return (
    <div className="order-history">
      <h2>Order History</h2>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <ul className="orders-list">
          {orders.map(order => (
            <li key={order.id} className="order-item">
              <div className="order-header">
                <span>Order #{order.id}</span>
                <span>{new Date(order.date).toLocaleDateString()}</span>
              </div>
              <ul className="order-items">
                {order.items.map(item => (
                  <li key={item.id}>
                    {item.name} (x{item.quantity}) - ₹{item.price} each
                  </li>
                ))}
              </ul>
              <div className="order-total">
                Total: ₹{order.total.toFixed(2)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OrderHistory;
