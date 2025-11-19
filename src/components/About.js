import React from "react";
import "./About.css";

export default function About() {
  return (
    <section className="about-section">
      <div className="about-wrapper">

        <div style={{padding: "30px"}}>
        <div className="about-tags">
          <span className="tag-default">About us</span>
          <span className="tag-active">Payouti</span>
        </div>

        <h2 className="about-title">
          Automate repetitive financial tasks, reduce manual errors, and free
          up your team's time for strategic planning and decision-making.
        </h2>

        <p className="about-subtext">
          Unlock the power of real-time analytics with our cutting-edge financial
          dashboard. Monitor your cash flow, track expenses, and forecast trends
          with precision—all in one place.
        </p>
        </div>

        <div className="stats-box">
          <div className="stat">
            <div className="stat-value">25k+</div>
            <div className="stat-label">Customers</div>
          </div>

          <div className="stat">
            <div className="stat-value">$2k+</div>
            <div className="stat-label">Raise Invest in 2024</div>
          </div>

          <div className="stat">
            <div className="stat-value">4.9</div>
            <div className="stat-label">Customer review</div>
          </div>

          <div className="stat">
            <div className="stat-value">205+</div>
            <div className="stat-label">Soybean varieties</div>
          </div>
        </div>

      </div>
    </section>
  );
}
