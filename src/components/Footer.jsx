import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">VELTRIX<span>.</span></Link>
          <p>
            A considered collection of exceptional automobiles, curated for collectors and driving purists.
          </p>
        </div>

        <div className="footer-col">
          <h4>Showroom</h4>
          <Link to="/cars">All Automobiles</Link>
          <Link to="/cars?brand=Porsche">Porsche</Link>
          <Link to="/cars?brand=Ferrari">Ferrari</Link>
          <Link to="/cars?brand=Lamborghini">Lamborghini</Link>
        </div>

        <div className="footer-col">
          <h4>Client Services</h4>
          <Link to="/wishlist">Saved Wishlist</Link>
          <Link to="/cart">Reservation Cart</Link>
          <Link to="/login">Client Portal</Link>
          <a href="mailto:hello@veltrix.example">Private Concierge</a>
        </div>

        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} VELTRIX Luxury Automobiles. Demo website for learning purposes.</small>
        </div>
      </div>
    </footer>
  );
}
