import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const StarIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="#fff">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default function RestaurantCard({ restaurant, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    if (onSelect) onSelect(restaurant);
    navigate(`/restaurant/${restaurant.id}`);
  };

  return (
    <div
      className={`restaurant-card ${hovered ? "restaurant-card-hovered" : ""}`}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="restaurant-card-img-wrapper">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className={`restaurant-card-img ${hovered ? "restaurant-card-img-hovered" : ""}`}
        />
        {restaurant.offer && (
          <div className="restaurant-card-offer">
            <span className="restaurant-card-offer-text">{restaurant.offer}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="restaurant-card-info">
        <h3 className="restaurant-card-name">{restaurant.name}</h3>

        <div className="restaurant-card-meta">
          <span className="restaurant-card-rating">
            <StarIcon /> {restaurant.rating}
          </span>
          <span className="restaurant-card-dot">•</span>
          <ClockIcon />
          <span className="restaurant-card-time">{restaurant.deliveryTime} mins</span>
        </div>

        <p className="restaurant-card-cuisine">{restaurant.cuisine}</p>
        <p className="restaurant-card-price">₹{restaurant.price} for two</p>
      </div>
    </div>
  );
}
