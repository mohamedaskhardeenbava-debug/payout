import React from "react";
import './Hero.css';
import image from './herophoto.svg'


export default function Hero() {
  return (
    
    <section className="hero-section">
      

      <div className="hero-container">

        <div className="hero-left">

          <div className="review-badge">
            <span className="badge-left">+1500 reviews</span>
            <span className="badge-rating">
              ⭐ 4.9
            </span>
          </div>

          <h1 className="hero-title">
            Elevate your<br />
            financial service<br />
            with Payouti
          </h1>

          <p className="hero-subtext">
            Streamline your business's financial management with our intuitive,
            scalable SaaS platform. Designed for U.S. enterprises, our solutions
            simplify complex processes.
          </p>
        </div>
        <div className="hero-right">
  <div className="video-wrapper">

    <video autoPlay muted loop className="hero-video">
      <source
        src="https://cdn.pixabay.com/video/2022/03/18/111179-689949805_large.mp4"
        type="video/mp4"
      />
    </video>

    <img
      src={image}  
      alt="exchange-card"
      className="video-overlay-card"
    />

  </div>
</div>

      </div>

      <div className="brand-strip">
        <div className="brands">
          <div className="brands-track">
            <span>⚡ Logoipsum</span>
            <span>⚙ Logoipsum</span>
            <span>🌊 Logoipsum</span>
            <span>☀️ Logoipsum</span>
            <span>⚡ Logoipsum</span>

            <span>⚡ Logoipsum</span>
            <span>⚙ Logoipsum</span>
            <span>🌊 Logoipsum</span>
            <span>☀️ Logoipsum</span>
            <span>⚡ Logoipsum</span>
          </div>
        </div>


        <div>
          <button className="button-started">
            <span className="free-default">Free trial</span>
            <span className="free-hover">Free trial</span>
          </button>
        </div> 
        <div> 
          <button className="download-started">
              <span className="download-default">Download app</span>
              <span className="download-hover">Download app</span>
          </button>
        </div>
      </div>
    </section>
  );
}
