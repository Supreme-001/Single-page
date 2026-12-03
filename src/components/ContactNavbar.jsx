import React from 'react';
import { Link } from 'react-router-dom';


const ContactNavbar = () => {
  return (
    <nav className="contact-navbar">
      <div className="contact-navbar-container">
        {/* Zendesk Logo */}
        <Link to="/" className="contact-navbar-logo">
          zendesk
        </Link>

        {/* Right Side Buttons */}
        <div className="contact-navbar-actions">
          <button className="contact-nav-btn contact-nav-btn-primary">
            Try for free
          </button>
          <button className="contact-nav-btn contact-nav-btn-secondary">
            View demo
          </button>
        </div>
      </div>
    </nav>
  );
};

export default ContactNavbar;