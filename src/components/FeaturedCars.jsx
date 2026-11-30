import React from "react";
import { Link } from "react-router-dom";
import { cars } from "../data/cars";
import CarCard from "./CarCard";
import "./FeaturedCars.css";

export default function FeaturedCars() {
  return (
    <section className="section" id="cars">
      <div className="container">
        <p className="eyebrow">Curated for you</p>
        <div className="featured-heading">
          <h2 className="section-title">Featured Collection</h2>
          <Link to="/cars" className="text-link">View all cars ↗</Link>
        </div>
        <p className="section-copy">Discover a selection of remarkable vehicles chosen for their design, performance and character.</p>
        <div className="car-grid featured-grid">{cars.slice(0, 3).map((car) => <CarCard key={car.id} car={car} />)}</div>
      </div>
    </section>
  );
}
