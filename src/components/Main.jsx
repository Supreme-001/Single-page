
import React from 'react';


const Main = () => {
  return (
    <>
    <main className="container-fluid py-4 py-md-5">
      <div className="event-banner">

        {/* LEFT SIDE */}
        <div className="event-left">

          {/* Event information */}
          <div className="event-info">

            <div className="event-heading">
              <h1>AI Summit<sup>26</sup></h1>
              <h2>a zendesk event</h2>
            </div>

            <p className="event-description">
              Join 30,000+ service leaders online to hear from experts at
              OpenAI, Lovable, AWS, and Uphold, get a first look at
              Zendesk’s latest AI innovations, and discover how
              top-performing brands turn AI ambition into real results.
            </p>

            <h6 className="event-type">DIGITAL EVENT</h6>

            <h6 className="event-date">
              NOVEMBER 12, 2026
            </h6>

            <button className="btn register-btn rounded-pill">
              Register now
            </button>

          </div>

          {/* Countdown */}
          <div className="countdown-section">

            <h3>Secure your spot</h3>

            <div className="countdown">
              <div className="countdown-box">7d</div>
              <div className="countdown-box">3h</div>
              <div className="countdown-box">55m</div>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE - SPEAKERS IMAGE */}
        <div className="event-image">
          <img
            src="https://web-assets.zendesk.com/cdn-cgi/image/q=65,f=auto,width=1600,fit=scale-down/zendesk/pages/home/zais2026/CountdownSpeakers@2x.jpg"
            alt="AI Summit speakers"
          />
        </div>

      </div>
    </main>

     <section className="ai-section container-fluid d-flex flex-column align-items-center justify-content-center text-center">

      <h2>
        AI that gets <span>smarter</span> with every
        <br className="desktop-break" /> resolution.
      </h2>

      <p>
        Achieve up to 80% automation with AI Agents that continuously
        learn from every interaction, handle more complex workflows,
        and deliver better outcomes.
      </p>

      <button className="btn ai-btn rounded-pill">
        Explore the platform
      </button>

    </section>
    </>
  );
};

export default Main;
