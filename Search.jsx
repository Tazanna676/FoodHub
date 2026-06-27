import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import RestaurantCard from "../components/RestaurantCard";
import { restaurants } from "../data/restaurants";

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#93959f" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export default function Search() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filtered = query.trim()
    ? restaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="page-wrapper">
      {/* Search Bar */}
      <div className="search-bar-wrapper">
        <div className="search-bar">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Restaurants and Food"
            className="search-input"
          />
          <SearchIcon />
        </div>
      </div>

      {/* Results */}
      {query.trim() && filtered.length > 0 && (
        <div>
          <h3 className="search-results-title">Results for "{query}"</h3>
          <div className="restaurant-grid">
            {filtered.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        </div>
      )}

      {/* No results */}
      {query.trim() && filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3 className="empty-state-title">No results found</h3>
          <p className="empty-state-sub">
            Try searching for a different restaurant or dish
          </p>
        </div>
      )}

      {/* Default: Popular Restaurants */}
      {!query.trim() && (
        <div>
          <h3 className="search-results-title">Popular Restaurants</h3>
          <div className="popular-grid">
            {restaurants.map((r) => (
              <div
                key={r.id}
                className="popular-item"
                onClick={() => navigate(`/restaurant/${r.id}`)}
              >
                <div className="popular-img-wrapper">
                  <img
                    src={r.image}
                    alt={r.name}
                    className="popular-img"
                  />
                </div>
                <p className="popular-name">
                  {r.name.length > 10 ? r.name.slice(0, 9) + "…" : r.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
