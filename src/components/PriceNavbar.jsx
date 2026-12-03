
import React from "react";
import { Link } from "react-router-dom";


const PriceNavbar = () => {
  return (
    <nav className="price-navbar">
      <div className="price-navbar-container">

        {/* Logo */}
        <Link to="/" className="price-navbar-logo">
          zendesk
        </Link>

        {/* Navigation links */}
        <div className="price-navbar-links">
          <a href="#">Platform <span>⌄</span></a>
          <a href="#">Products <span>⌄</span></a>
          <a href="#">Solutions <span>⌄</span></a>
          <a href="#">Resources <span>⌄</span></a>
          <a href="#">Pricing</a>
        </div>

        {/* Action buttons */}
        <div className="price-navbar-actions">
          <a href="#" className="price-try-btn">
            Try for free
          </a>

          <a href="#" className="price-contact-btn">
            Contact Sales
          </a>
        </div>

        {/* Mobile menu */}
        <button className="price-navbar-toggle">
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </nav>
  );
};

export default PriceNavbar;
