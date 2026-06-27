import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { restaurants, menuItems } from "../data/restaurants";

const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const StarIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="#fff">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const CATEGORIES = ["All", "Pizza", "Burgers", "Chinese", "Desserts"];

export default function RestaurantPage({ cart, setCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find((r) => r.id === parseInt(id));
  const [activeCategory, setActiveCategory] = useState("All");

  if (!restaurant) {
    return (
      <div className="page-wrapper empty-state">
        <p>Restaurant not found.</p>
        <button className="btn-primary" onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    );
  }

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((m) => m.category === activeCategory);

  const getQty = (itemId) => cart.find((c) => c.id === itemId)?.qty || 0;

  const updateCart = (item, delta) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (!existing && delta > 0) return [...prev, { ...item, qty: 1 }];
      return prev
        .map((c) => (c.id === item.id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0);
    });
  };

  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const cartQty = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <div className="page-wrapper" style={{ paddingBottom: cart.length > 0 ? 100 : 48 }}>
      {/* Back */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        <BackIcon /> Back to restaurants
      </button>

      {/* Hero */}
      <div className="restaurant-hero">
        <img src={restaurant.image} alt={restaurant.name} className="restaurant-hero-img" />
        <div className="restaurant-hero-overlay" />
        <div className="restaurant-hero-info">
          <h1 className="restaurant-hero-name">{restaurant.name}</h1>
          <p className="restaurant-hero-cuisine">{restaurant.cuisine}</p>
          <div className="restaurant-hero-meta">
            <span className="restaurant-hero-rating">
              <StarIcon /> {restaurant.rating}
            </span>
            <span>• {restaurant.deliveryTime} mins delivery</span>
            <span>• ₹{restaurant.price} for two</span>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="filter-bar" style={{ marginTop: 24 }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`filter-chip ${activeCategory === c ? "filter-chip-active" : ""}`}
            onClick={() => setActiveCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Menu */}
      <div className="menu-list">
        {filtered.map((item, i) => (
          <div
            key={item.id}
            className="menu-item"
            style={{
              borderBottom:
                i < filtered.length - 1 ? "1px solid #f0f0f0" : "none",
            }}
          >
            <div className="menu-item-info">
              <div className="menu-item-header">
                <span
                  className="veg-badge"
                  style={{ borderColor: item.veg ? "#48c479" : "#e23744" }}
                >
                  <span
                    className="veg-dot"
                    style={{ background: item.veg ? "#48c479" : "#e23744" }}
                  />
                </span>
                <h4 className="menu-item-name">{item.name}</h4>
              </div>
              <p className="menu-item-price">₹{item.price}</p>
              <p className="menu-item-desc">{item.desc}</p>
            </div>

            <div className="menu-item-right">
              <img src={item.image} alt={item.name} className="menu-item-img" />
              {getQty(item.id) === 0 ? (
                <button
                  className="menu-add-btn"
                  onClick={() => updateCart(item, 1)}
                >
                  ADD
                </button>
              ) : (
                <div className="menu-qty-control">
                  <button onClick={() => updateCart(item, -1)}>−</button>
                  <span>{getQty(item.id)}</span>
                  <button onClick={() => updateCart(item, 1)}>+</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Floating Cart Bar */}
      {cart.length > 0 && (
        <div className="floating-cart-bar">
          <div className="floating-cart-info">
            <span className="floating-cart-qty">
              {cartQty} item{cartQty !== 1 ? "s" : ""}
            </span>
            <span className="floating-cart-total"> • ₹{cartTotal}</span>
          </div>
          <button
            className="floating-cart-btn"
            onClick={() => navigate("/cart")}
          >
            View Cart →
          </button>
        </div>
      )}
    </div>
  );
}
