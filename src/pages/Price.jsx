
import React, { useState } from "react";

const Price = () => {
  const [activeTab, setActiveTab] = useState("Customer Service");

  const plans = [
    {
      name: "Support Team",
      description:
        "For teams that have outgrown a shared inbox and need core support essentials.",
      price: "$19",
      features: [
        "Email and ticketing system",
        "Ticket routing",
        "Prebuilt analytics dashboards",
        "Pre-written responses",
        "Customer context",
        "Automations and triggers",
      ],
    },
    {
      name: "Suite Team",
      description:
        "For teams ready to unify support channels and automate resolutions with AI Agents.",
      price: "$55",
      features: [
        "AI Agents",
        "Knowledge Base",
        "Action Builder",
        "Omnichannel routing",
        "Messaging and live chat",
        "Telephony",
      ],
      previous: "Support Team features, plus:",
    },
    {
      name: "Suite Professional",
      description:
        "For teams optimizing support operations with advanced automation and AI-driven insights.",
      price: "$115",
      popular: true,
      features: [
        "Admin Copilot",
        "App Builder",
        "Writing Tools",
        "Quick Reports",
        "Skills-based routing",
        "IVR phone tree",
      ],
      previous: "Suite Team features, plus:",
    },
    {
      name: "Suite Enterprise + Copilot",
      description:
        "For teams needing advanced security, governance and the most proactive AI assistant.",
      features: [
        "Intelligent Triage",
        "Auto Assist",
        "Generative AI for Voice",
        "Approval workflows",
        "Sandbox environment",
        "Custom agent roles",
      ],
      previous: "Suite Professional features, plus:",
    },
  ];

  return (
    <section className="pricing-section">

      {/* Pricing selector */}
      <div className="pricing-selector">
        <p>View pricing for:</p>

        <div className="pricing-tabs">
          {["Customer Service", "Employee Service", "Contact Center"].map(
            (tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            )
          )}
        </div>
      </div>

      {/* Heading */}
      <div className="pricing-heading">
        <h1>
          Pricing for the{" "}
          <span>#1 AI customer service solution</span>
        </h1>
      </div>

      {/* Pricing cards */}
      <div className="pricing-container">

        {plans.map((plan, index) => (
          <div
            className={`pricing-card ${
              plan.popular ? "popular-card" : ""
            }`}
            key={plan.name}
          >

            {plan.popular && (
              <div className="popular-badge">
                MOST POPULAR
              </div>
            )}

            <div className="pricing-card-content">

              <h3>{plan.name}</h3>

              <p className="plan-description">
                {plan.description}
              </p>

              <div className="plan-price">
                {plan.price ? (
                  <>
                    <strong>{plan.price}</strong>
                    <span> agent/month paid yearly</span>
                  </>
                ) 
                : (
                  <span className="enterprise-price">
                    
                  </span>
                )
                }
              </div>

              <button className="buy-button">
                {index === 3 ? "Talk to Sales" : "Buy now"}
              </button>

              <div className="features-divider"></div>

              <p className="features-heading">
                {plan.previous || "Starting with the basics"}
              </p>

              <ul className="features-list">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    {index !== 0 && i < 4 && (
                      <span className="ai-icon">✦AI</span>
                    )}

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

            </div>
          </div>
        ))}

      </div>

      {/* Bottom text */}
      <div className="pricing-footer">
        <h5>
          Still need help deciding?{" "}
          <a href="#">Compare all plan features</a>, or{" "}
          <a href="#" className="text-success">
            start a trial
          </a>
        </h5>
      </div>

    </section>
  );
};

export default Price;
