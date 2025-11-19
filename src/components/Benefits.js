import React, { useState } from "react";
import "./Benefits.css";

export default function Benefits() {
  const items = [
    {
      title: "Real-Time Financial Analytics.",
      text: "Unlock the power of real-time analytics with our cutting-edge financial dashboard. Monitor your cash flow, track expenses, and forecast trends with precision—all in one place.",
    },
    {
      title: "Scalable Solutions and Data Import/Export Flexibility.",
      text: "Empower your growth with seamless scalability and flexible data handling. Import, export, and integrate information effortlessly while adapting to evolving business needs.",
    },
    {
      title: "24/7 Expert Support",
      text: "Our expert support team is available 24/7 to assist with onboarding.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="benefits-section" id="benefits">
      <div className="benefits-wrapper">

        <div className="benefits-left">

          <div className="benefits-tags">
            <span className="tag-default">Benefits</span>
            <span className="tag-active">Payouti</span>
          </div>

          <h3 className="benefits-title">
            Empower your financial operations with Next-Gen SaaS solutions.
          </h3>

          <div className="benefits-accordion">

            {items.map((item, i) => (
              <div
                key={i}
                className={`accordion-item ${openIndex === i ? "active" : ""}`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <div className="accordion-header">{item.title}</div>

                <div
                  className={`accordion-content-wrapper ${
                    openIndex === i ? "open" : ""
                  }`}
                >
                  <div className="accordion-content">{item.text}</div>
                </div>
              </div>
            ))}

          </div>
        </div>

        <div className="benefits-right">
          <div
            style={{
              borderRadius: 45,
              overflow: "hidden",
              border: "none",
            }}
          >
            <img
              className="demo-image"
              src="https://cdn.prod.website-files.com/689cff5440636e859343e14f/68c984045021d834281bd358_graphic.avif"
              alt="Graphic"
            />
          </div>

          
        </div>
      </div>
    </section>
  );
}
