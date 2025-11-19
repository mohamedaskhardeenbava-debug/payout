import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-wrapper">

        <div className="top-content">
          <div className="footer-cta">
          <div className="cta-icon">↗</div>
          <h3 className="cta-title">Financial planning, for humans.</h3>
          <button className="btnn-started">
            <span className="textt-default">Contact us</span>
            <span className="textt-hover">Contact us</span>
          </button>

        </div>

        <div className="upper">
        <div className="footer-links">
          
            <div className="footer-col">
            <h4>Features</h4>
            <a href="#">Payment</a>
            <a href="#">Card</a>
            <a href="#">Pricing</a>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Help</a>
            <a href="#">FAQ</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-col">
            <h4>Features</h4>
            <a href="#">Licensing</a>
            <a href="#">Changelog</a>
            <a href="#">Guide</a>
          </div>
          </div>
          <div style={{display: "flex", justifyContent:"space-between"}}>
            <p className="footer-tagline">
          Make your complicated finance more simple
          </p>
          <p className="footer-copy">©2025</p>
          </div>
        </div>
        </div>
<div className="footer-bigtext">Payouti</div>

      </div>
    </footer>
  );
}
