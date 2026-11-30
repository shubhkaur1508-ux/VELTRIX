import React from "react";
import { Link, useParams } from "react-router-dom";
import { cars } from "../data/cars";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import CarCard from "../components/CarCard";
import "./CarDetails.css";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find((item) => item.id === Number(id));
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  if (!car) {
    return (
      <main className="not-found">
        <h1>Vehicle not found</h1>
        <Link to="/cars" className="primary-btn">Back to collection</Link>
      </main>
    );
  }

  const saved = isInWishlist(car.id);
  const relatedCars = cars.filter((item) => item.id !== car.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(car);
    showToast(`Added ${car.model} to your cart`);
  };

  const handleWishlist = () => {
    if (saved) {
      removeFromWishlist(car.id);
      showToast(`Removed ${car.name} from wishlist`);
    } else {
      addToWishlist(car);
      showToast(`Saved ${car.name} to wishlist`);
    }
  };

  return (
    <main className="details-page">
      <div className="container">
        <Link to="/cars" className="back-link">← Back to collection</Link>

        <div className="details-layout">
          <div className="details-photo">
            <img src={car.image} alt={car.model} />
            {car.badge && <span className="details-badge">{car.badge}</span>}
          </div>

          <div className="details-info">
            <p className="eyebrow">{car.brand} • {car.year}</p>
            <h1>{car.model}</h1>
            <p className="details-description">{car.description}</p>

            <div className="details-price-row">
              <div>
                <span className="price-label">EX-SHOWROOM VALUATION</span>
                <h2 className="details-price">{car.priceLabel}</h2>
              </div>
              <span className="availability-pill">Available for Private Viewing</span>
            </div>

            <div className="spec-grid">
              <div><span>ENGINE</span><strong>{car.engine}</strong></div>
              <div><span>POWER</span><strong>{car.horsepower}</strong></div>
              <div><span>0–100 KM/H</span><strong>{car.zeroToHundred}</strong></div>
              <div><span>TOP SPEED</span><strong>{car.topSpeed}</strong></div>
              <div><span>TRANSMISSION</span><strong>{car.transmission}</strong></div>
              <div><span>FUEL / BODY</span><strong>{car.fuel} • {car.body}</strong></div>
            </div>

            <div className="details-actions">
              <button className="primary-btn" onClick={handleAddToCart}>
                Reserve / Add to Cart
              </button>
              <button className="secondary-btn" onClick={handleWishlist}>
                {saved ? "♥ Saved in Wishlist" : "♡ Save to Wishlist"}
              </button>
            </div>
          </div>
        </div>

        <section className="related-section">
          <p className="eyebrow">Continue exploring</p>
          <h2 className="section-title">You May Also Admire</h2>
          <div className="car-grid">
            {relatedCars.map((item) => (
              <CarCard key={item.id} car={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
