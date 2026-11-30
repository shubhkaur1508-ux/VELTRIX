import React from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import "./CarCard.css";

export default function CarCard({ car }) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const saved = isInWishlist(car.id);

  const handleWishlist = () => {
    if (saved) {
      removeFromWishlist(car.id);
      showToast(`Removed ${car.name} from wishlist`);
    } else {
      addToWishlist(car);
      showToast(`Saved ${car.name} to wishlist`);
    }
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    addToCart(car);
    showToast(`Added ${car.model} to your cart`);
  };

  return (
    <article className="car-card">
      <div className="car-card-image">
        <Link to={`/cars/${car.id}`} className="car-image-link">
          <img src={car.image} alt={car.model} loading="lazy" />
          <div className="car-image-vignette" />
        </Link>

        {car.badge && <span className="car-badge">{car.badge}</span>}

        <button
          className={`heart-btn ${saved ? "saved" : ""}`}
          onClick={handleWishlist}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.9"
          >
            <path d="M12 21s-7-4.5-9.5-9C.6 8.6 2.5 5 6 5c2.1 0 3.7 1.1 4.6 2.5C11.5 6.1 13.1 5 15.2 5c3.5 0 5.4 3.6 3.5 7-2.5 4.5-6.7 9-6.7 9z" />
          </svg>
        </button>

        <button className="quick-add-btn" onClick={handleQuickAdd}>
          + Quick Reserve
        </button>
      </div>

      <div className="car-card-body">
        <p className="car-brand">
          <span>{car.brand}</span>
          <span className="car-year">{car.year}</span>
        </p>
        <h3>
          <Link to={`/cars/${car.id}`}>{car.model}</Link>
        </h3>

        <div className="car-card-meta">
          <span>{car.horsepower}</span>
          <span>{car.zeroToHundred}</span>
          <span>{car.fuel}</span>
          <span>{car.body}</span>
        </div>

        <div className="car-card-bottom">
          <strong>{car.priceLabel}</strong>
          <Link to={`/cars/${car.id}`} className="car-details-link">
            View Details <span>↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
