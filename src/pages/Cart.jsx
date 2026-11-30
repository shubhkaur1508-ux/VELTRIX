import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import "./Cart.css";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { showToast } = useToast();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="account-page section">
      <div className="container">
        <p className="eyebrow">Your selection</p>
        <h1 className="section-title">Reservation Cart</h1>

        {!cart.length ? (
          <div className="empty-state">
            <h2>Your cart is empty</h2>
            <p>Explore the collection and reserve your next flagship automobile.</p>
            <Link className="primary-btn" to="/cars">Explore Collection</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-list">
              {cart.map((item) => (
                <article className="cart-row" key={item.id}>
                  <Link to={`/cars/${item.id}`} className="cart-row-img">
                    <img src={item.image} alt={item.model} />
                  </Link>
                  <div className="cart-row-info">
                    <p className="eyebrow">{item.brand} • {item.year}</p>
                    <h2><Link to={`/cars/${item.id}`}>{item.model}</Link></h2>
                    <strong className="cart-price">{item.priceLabel}</strong>
                    <div className="cart-row-controls">
                      <div className="quantity">
                        <button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity">−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <button
                        className="remove-link"
                        onClick={() => {
                          removeFromCart(item.id);
                          showToast(`Removed ${item.name} from cart`);
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="summary-card">
              <h2>Order Summary</h2>
              <p>Selected vehicles <strong>{count}</strong></p>
              <p>Concierge delivery <strong>Complimentary</strong></p>
              <p className="summary-total">Estimated valuation <strong>₹{total.toFixed(2)} Cr</strong></p>
              <button
                className="primary-btn"
                onClick={() => showToast("Reservation request received (demo mode — no payment processed).")}
              >
                Request Reservation
              </button>
              <small>Demo only — checkout and payment are not connected.</small>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
