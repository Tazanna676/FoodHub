import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import RestaurantCard from "../components/RestaurantCard";
import { restaurants } from "../data/restaurants";

const ChevLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ChevRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const FILTERS = ["All", "Pure Veg", "Ratings 4.0+", "Fast Delivery", "Offers"];

export default function Home() {
  const scrollRef = useRef(null);
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const scroll = (dir) =>
    scrollRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  const filtered = restaurants.filter((r) => {
    if (filter === "Pure Veg") return false; // demo
    if (filter === "Ratings 4.0+") return r.rating >= 4.0;
    if (filter === "Fast Delivery") return parseInt(r.deliveryTime) <= 30;
    if (filter === "Offers") return r.offer !== null;
    return true;
  });

  return (
    <div className="page-wrapper">
      {/* ── Hero Banner ── */}
      <div className="hero-banner">
        <div className="hero-content">
          <p className="hero-location">📍 Noida, Sector 62</p>
          <h1 className="hero-title">
            Hungry? We've got <br /> you covered 🍕
          </h1>
          <p className="hero-sub">Order from 500+ restaurants near you</p>
          <button className="hero-btn" onClick={() => navigate("/search")}>
            Explore Restaurants →
          </button>
        </div>
        <div className="hero-emoji">🍔</div>
      </div>

      {/* ── Filter Chips ── */}
      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-chip ${filter === f ? "filter-chip-active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ── Top Chains Carousel ── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Top restaurant chains in Noida</h2>
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={() => scroll(-1)}>
              <ChevLeft />
            </button>
            <button className="carousel-btn" onClick={() => scroll(1)}>
              <ChevRight />
            </button>
          </div>
        </div>
        <hr className="section-divider" />

        <div className="carousel" ref={scrollRef}>
          {restaurants.slice(0, 8).map((r) => (
            <div
              key={r.id}
              className="carousel-item"
              onClick={() => navigate(`/restaurant/${r.id}`)}
            >
              <div className="carousel-img-wrapper">
                <img src={r.image} alt={r.name} className="carousel-img" />
              </div>
              <p className="carousel-name">{r.name}</p>
              <p className="carousel-cuisine">{r.cuisine.split(",")[0]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── All Restaurants Grid ── */}
      <section className="section">
        <h2 className="section-title">
          Restaurants with online food delivery in Noida
        </h2>
        <hr className="section-divider" />

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No restaurants match this filter.</p>
          </div>
        ) : (
          <div className="restaurant-grid">
            {filtered.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
