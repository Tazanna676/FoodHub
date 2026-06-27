import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="footer-logo-icon">🍽️</div>
            <span className="footer-logo-text">FoodWeb</span>
          </div>
          <p className="footer-tagline">
            Delivering happiness to your doorstep, one meal at a time.
          </p>
          <div className="footer-socials">
            {["📘", "🐦", "📸", "▶️"].map((icon, i) => (
              <span key={i} className="footer-social-icon">{icon}</span>
            ))}
          </div>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4 className="footer-col-title">Company</h4>
          <ul className="footer-col-list">
            {["About Us", "Team", "Careers", "Blog", "Press"].map((item) => (
              <li key={item}><Link to="/" className="footer-col-link">{item}</Link></li>
            ))}
          </ul>
        </div>

        {/* For Restaurants */}
        <div className="footer-col">
          <h4 className="footer-col-title">For Restaurants</h4>
          <ul className="footer-col-list">
            {["Partner With Us", "Apps For You", "Business Type", "Advertise"].map((item) => (
              <li key={item}><Link to="/help" className="footer-col-link">{item}</Link></li>
            ))}
          </ul>
        </div>

        {/* Learn More */}
        <div className="footer-col">
          <h4 className="footer-col-title">Learn More</h4>
          <ul className="footer-col-list">
            {["Privacy Policy", "Terms & Conditions", "Cookie Policy", "Refund Policy"].map((item) => (
              <li key={item}><Link to="/help" className="footer-col-link">{item}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4 className="footer-col-title">Contact Us</h4>
          <ul className="footer-col-list footer-contact">
            <li>📍 Sector 62, Noida, UP</li>
            <li>📞 1800-123-4567</li>
            <li>✉️ support@foodweb.in</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FoodWeb Pvt. Ltd. All rights reserved.</p>
        <p>Made with ❤️ in India</p>
      </div>
    </footer>
  );
}
