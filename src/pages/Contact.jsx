import React from 'react';


const Contact = () => {
  return (
    <div className="contact-wrapper">
      {/* Left Column - Form */}
      <div className="contact-left">
        <span className="contact-label">CONTACT US</span>
        <h1 className="contact-title">Get in touch with sales</h1>
        <p className="contact-subtitle">
          We'll help you find the right solutions and pricing for your business. Fill out the form below and our team will get back to you shortly.
        </p>

        <form className="contact-form">
          {/* Work Email is now first as requested */}
          <div className="form-group">
            <label htmlFor="email">Work email</label>
            <input type="email" id="email" defaultValue="@company.us" />
          </div>

          {/* First and Last Name grouped below */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="first-name">First name</label>
              <input type="text" id="first-name" />
            </div>
            <div className="form-group">
              <label htmlFor="last-name">Last name</label>
              <input type="text" id="last-name" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="4"></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="country">Country</label>
            <select id="country" defaultValue="Nigeria">
              <option value="Nigeria">Nigeria</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
            </select>
          </div>

          <div className="form-checkbox-group">
            <input type="checkbox" id="marketing" />
            <label htmlFor="marketing">
              Yes, I would like to receive marketing-related communications about Zendesk products, services, and events. I understand I may unsubscribe at any time.
            </label>
          </div>

          <p className="privacy-text">
            By submitting my personal data, I consent to Zendesk collecting, processing, and storing my information in accordance with the <a href="#privacy">Zendesk Privacy Notice</a>.
          </p>

          <button type="submit" className="submit-btn">Send message</button>
        </form>
      </div>

      {/* Right Column - Support Info */}
      <div className="contact-right">
        <div className="support-block">
          <h2>Product & account support</h2>
          <p>Always open for business. Find answers to common questions in our knowledge base.</p>
          <a href="#help" className="help-link">
            Visit Help Center <span className="arrow">→</span>
          </a>
        </div>

        <div className="support-block">
          <h2>Talk with us</h2>
          <p>
            Give us a call at <strong>1-888-851-9456</strong><br />
            Available Mon-Fri, 8am-6pm ET (Excluding holidays)
          </p>
        </div>
      </div>

    </div>
  );
};

export default Contact;