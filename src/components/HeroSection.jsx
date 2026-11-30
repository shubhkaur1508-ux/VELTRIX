import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cars } from "../data/cars";
import "./HeroSection.css";

const showcaseCars = [cars[0], cars[4], cars[6], cars[7]];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentCar = showcaseCars[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseCars.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      {showcaseCars.map((car, idx) => (
        <div
          key={car.id}
          className={`hero-slide ${idx === activeIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${car.image})` }}
          aria-hidden={idx !== activeIndex}
        />
      ))}
      <div className="hero-overlay" />

      <div className="hero-inner container">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" />
            The art of automotive excellence
          </p>
          <h1>
            Find the Car<br />
            That <span>Defines You.</span>
          </h1>
          <p className="hero-copy">
            A considered collection of exceptional automobiles—curated for collectors, enthusiasts, and those who appreciate the extraordinary.
          </p>
          <div className="hero-cta-row">
            <Link to="/cars" className="primary-btn">
              Explore Collection <span>↗</span>
            </Link>
            <a href="#cars" className="hero-ghost-btn">
              Featured Marques
            </a>
          </div>
        </div>

        <aside className="hero-spotlight" aria-label="Featured vehicle spotlight">
          <div className="spotlight-top">
            <span className="spotlight-label">NOW SHOWCASING</span>
            <span className="spotlight-counter">
              0{activeIndex + 1} / 0{showcaseCars.length}
            </span>
          </div>
          <h2>{currentCar.model}</h2>
          <p className="spotlight-engine">{currentCar.engine}</p>
          <div className="spotlight-specs">
            <div>
              <span>POWER</span>
              <strong>{currentCar.horsepower}</strong>
            </div>
            <div>
              <span>0–100 KM/H</span>
              <strong>{currentCar.zeroToHundred}</strong>
            </div>
            <div>
              <span>VALUATION</span>
              <strong>{currentCar.priceLabel}</strong>
            </div>
          </div>
          <Link to={`/cars/${currentCar.id}`} className="spotlight-link">
            Inspect Vehicle <span>↗</span>
          </Link>
        </aside>
      </div>

      <div className="hero-bottom container">
        <div className="hero-dots" role="tablist" aria-label="Hero showcase slides">
          {showcaseCars.map((car, idx) => (
            <button
              key={car.id}
              className={`hero-dot ${idx === activeIndex ? "active" : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${car.model}`}
              aria-selected={idx === activeIndex}
            >
              <span>0{idx + 1}</span>
              <small>{car.name}</small>
            </button>
          ))}
        </div>
        <a href="#marques" className="scroll-cue">
          SCROLL TO EXPLORE ↓
        </a>
      </div>
    </section>
  );
}
