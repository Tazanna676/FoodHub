import React from "react";
import { Link, useLocation } from "react-router-dom";

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CartIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

export default function Navbar({ cartCount }) {
  const location = useLocation();
  const active = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <div className="navbar-logo-icon">🍽️</div>
        <span className="navbar-logo-text">FoodWeb</span>
      </Link>

      <div className="navbar-links">
        <Link to="/" className={`nav-link ${active("/") ? "nav-link-active" : ""}`}>
          Home
        </Link>
        <Link to="/help" className={`nav-link ${active("/help") ? "nav-link-active" : ""}`}>
          Help
        </Link>
        <Link to="/search" className={`nav-link ${active("/search") ? "nav-link-active" : ""}`}>
          Search <SearchIcon />
        </Link>
        <Link to="/cart" className={`nav-link nav-link-cart ${active("/cart") ? "nav-link-active" : ""}`}>
          <CartIcon />
          Cart
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}
