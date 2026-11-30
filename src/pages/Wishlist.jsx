import React from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import CarCard from "../components/CarCard";

export default function Wishlist() {
  const { wishlist } = useWishlist();
  return (
    <main className="section account-page">
      <div className="container">
        <p className="eyebrow">Saved for later</p><h1 className="section-title">My Wishlist</h1>
        {wishlist.length ? <div className="car-grid">{wishlist.map((car) => <CarCard key={car.id} car={car} />)}</div> : <div className="empty-state"><h2>Your wishlist is empty</h2><p>Save the cars you love and find them here.</p><Link to="/cars" className="primary-btn">Explore Collection</Link></div>}
      </div>
    </main>
  );
}
