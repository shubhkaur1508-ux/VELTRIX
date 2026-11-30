import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { cars } from "../data/cars";
import CarCard from "../components/CarCard";
import "./Cars.css";

const bodyTypes = ["All", ...new Set(cars.map((car) => car.body))];
const brands = ["All", ...new Set(cars.map((car) => car.brand))];

export default function Cars() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [brand, setBrand] = useState(params.get("brand") || "All");
  const [bodyType, setBodyType] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    setSearch(params.get("search") || "");
    setBrand(params.get("brand") || "All");
  }, [params]);

  const filteredCars = useMemo(() => {
    const term = search.toLowerCase().trim();
    const list = cars.filter((car) => {
      const matchesSearch =
        !term ||
        `${car.name} ${car.brand} ${car.model} ${car.body} ${car.fuel}`.toLowerCase().includes(term);
      const matchesBrand = brand === "All" || car.brand === brand;
      const matchesBody = bodyType === "All" || car.body === bodyType;
      return matchesSearch && matchesBrand && matchesBody;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "newest") return [...list].sort((a, b) => b.year - a.year);
    return list;
  }, [search, brand, bodyType, sortBy]);

  const syncParams = (nextSearch, nextBrand) => {
    const next = {};
    if (nextSearch) next.search = nextSearch;
    if (nextBrand && nextBrand !== "All") next.brand = nextBrand;
    setParams(next);
  };

  const handleSearch = (value) => {
    setSearch(value);
    syncParams(value, brand);
  };

  const handleBrand = (value) => {
    setBrand(value);
    syncParams(search, value);
  };

  const resetAll = () => {
    setSearch("");
    setBrand("All");
    setBodyType("All");
    setSortBy("featured");
    setParams({});
  };

  return (
    <main className="cars-page section">
      <div className="container">
        <div className="cars-header">
          <div>
            <p className="eyebrow">The collection</p>
            <h1 className="section-title">Explore Our Automobiles</h1>
            <p className="section-copy">
              Browse our curated range of flagship coupes, supercars, and executive grand tourers.
            </p>
          </div>
          <p className="results-count">
            Showing <strong>{filteredCars.length}</strong> of {cars.length} vehicles
          </p>
        </div>

        <div className="cars-toolbar">
          <div className="search-input-wrap">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by model, brand, or fuel..."
              aria-label="Search cars"
            />
          </div>

          <select value={brand} onChange={(e) => handleBrand(e.target.value)} aria-label="Filter by brand">
            {brands.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Marques" : item}
              </option>
            ))}
          </select>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort cars">
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Year: Newest</option>
          </select>
        </div>

        <div className="body-pills" role="group" aria-label="Filter by body style">
          {bodyTypes.map((type) => (
            <button
              key={type}
              className={`body-pill ${bodyType === type ? "active" : ""}`}
              onClick={() => setBodyType(type)}
            >
              {type}
            </button>
          ))}
          {(search || brand !== "All" || bodyType !== "All" || sortBy !== "featured") && (
            <button className="clear-filters-link" onClick={resetAll}>
              Reset all
            </button>
          )}
        </div>

        {filteredCars.length ? (
          <div className="car-grid">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h2>No matching vehicles</h2>
            <p>Try adjusting your search term, marque, or body style filter.</p>
            <button className="secondary-btn" onClick={resetAll}>
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
