
import React from 'react';

const Headerr = () => {
  return (
    <> 
    <section className="hero-section m-3">
      <div className="hero-content d-flex flex-column justify-content-center">

        <h1>AI-POWERED CUSTOMER SERVICE PLATFORM</h1>

        <h2>
          Automate up to 80% <br className="desktop-break" />
          of interactions with <br className="desktop-break" />
          Zendesk AI agents.
        </h2>

        <p className="hero-description">
          Built to improve with every resolution. Proven across 4.8B+ resolutions.
        </p>

        <div className="hero-form">
          <p>14-day free trial. No credit card required.</p>

          <div className="d-flex flex-wrap gap-2">
            <input
              className="form-control hero-input py-2 px-3"
              type="email"
              placeholder="name@company.com"
            />

            <button className="btn try-btn rounded-pill px-4 py-2">
              Try for free
            </button>
          </div>

          <p className="mt-3">
            By submitting, I agree to Zendesk's Privacy Notice.
          </p>
        </div>

      </div>
    </section>

    <div className="trusted-section container-fluid py-5">
      
        <h2 className="text-center mb-5">22,000+ service teams trust Zendesk AI</h2>
        
      
      <div className="trusted-logos d-flex justify-content-center align-items-center flex-wrap gap-5"> 
        <img src="https://web-assets.zendesk.com/is/image/zendesk/Siemens_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=avif-alpha&qlt=65&scale=2" alt="img" />
        <img src="https://web-assets.zendesk.com/is/image/zendesk/Github_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=avif-alpha&qlt=65&scale=2" alt="img" />
        <img src="https://web-assets.zendesk.com/is/image/zendesk/Uber_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=avif-alpha&qlt=65&scale=2" alt="" />
        <img src="https://web-assets.zendesk.com/is/image/zendesk/Box_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=avif-alpha&qlt=65&scale=2" alt="" />
        <img src="https://web-assets.zendesk.com/is/image/zendesk/Vimeo_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=avif-alpha&qlt=65&scale=2" alt="" />
        <img src="https://web-assets.zendesk.com/is/image/zendesk/Lush_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=avif-alpha&qlt=65&scale=2" alt="" />
        <img src="https://web-assets.zendesk.com/is/image/zendesk/Tesco_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=avif-alpha&qlt=65&scale=2" alt="" />
        <img src="https://web-assets.zendesk.com/is/image/zendesk/Discord_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=avif-alpha&qlt=65&scale=2" alt="" />

      </div>
    </div>
    </>
  );
};

export default Headerr;
