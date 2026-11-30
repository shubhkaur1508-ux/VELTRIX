import React from "react";
import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import FeaturedCars from "../components/FeaturedCars";
import { cars } from "../data/cars";
import "./Home.css";

const marques = [...new Set(cars.map((car) => car.brand))];

const pillars = [
  {
    number: "01",
    title: "Curated Provenance",
    copy: "Every automobile is hand-selected for its engineering pedigree, specification rarity, and documented service history."
  },
  {
    number: "02",
    title: "Bespoke Concierge",
    copy: "Dedicated advisors guide your acquisition, tailoring financing, bespoke finishes, and private viewings around your schedule."
  },
  {
    number: "03",
    title: "White-Glove Delivery",
    copy: "Enclosed climate-controlled transport directly to your residence, complete with comprehensive handover briefing."
  }
];

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="marques-strip" id="marques" aria-label="Featured automotive marques">
        <div className="container marques-inner">
          <span className="marques-label">REPRESENTED MARQUES</span>
          <div className="marques-list">
            {marques.map((brand) => (
              <Link key={brand} to={`/cars?brand=${encodeURIComponent(brand)}`} className="marque-item">
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FeaturedCars />

      <section className="about-section section" id="about">
        <div className="container">
          <div className="about-header">
            <div>
              <p className="eyebrow">The VELTRIX standard</p>
              <h2 className="section-title">
                More than a car.<br />A considered choice.
              </h2>
            </div>
            <div className="about-stats">
              <div>
                <strong>100%</strong>
                <span>Certified Provenance</span>
              </div>
              <div>
                <strong>{cars.length}</strong>
                <span>Curated Flagships</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Private Concierge</span>
              </div>
            </div>
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar) => (
              <article key={pillar.number} className="pillar-card">
                <span className="pillar-num">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-strip" id="contact">
        <div className="contact-glow" aria-hidden="true" />
        <div className="container contact-inner">
          <div>
            <p className="eyebrow contact-eyebrow">Private Salon & Concierge</p>
            <h2>Looking for something truly exceptional?</h2>
            <p className="contact-subcopy">
              Arrange a private showroom appointment or request bespoke sourcing for a rare specification.
            </p>
          </div>
          <div className="contact-actions">
            <Link to="/cars" className="primary-btn">Browse Collection <span>↗</span></Link>
            <a href="mailto:hello@veltrix.example" className="secondary-btn contact-btn">
              Contact Advisor
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
