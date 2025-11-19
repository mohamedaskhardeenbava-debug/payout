import "./Pricing.css";

export default function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-wrapper">

        <div className="pricing-tags">
          <span className="tag-default">Pricing</span>
          <span className="tag-active">Payouti</span>
        </div>

        <h2 className="pricing-title">Simple, transparent pricing</h2>

        
        <p className="pricing-subtext">
          Choose a plan that fits your business needs and budget. No hidden fees, no surprises—just
          straightforward pricing for powerful financial management.
        </p>

        <div className="pricing-grid">
          <div className="price-card">
            <div  className="price-card-header">
              <div>
                <h3>Starter</h3>
                <p className="plan-desc">Perfect choice for small startups</p>
              </div>
            <div className="icon-bubble">👜</div>
            </div>

            <div className="price-amount">
              $99 <span>/month</span>
            </div>

            <button className="btn-started">
              <span className="text-default">Get Started</span>
              <span className="text-hover">Get Started</span>
            </button>

            <div className="features-box">
              <p><span>✔</span> Simplified workflow options included.</p>
              <p><span>✔</span> The Starter Plan provides essential features for teams beginning their financial journey.</p>
              <p><span>✔</span> Basic system integrations with essential support.</p>
            </div>
          </div>

          <div className="price-card">
            <div className="price-card-header">
              <div>
                <h3>Standard</h3>
                <p className="plan-desc">Designed for growing businesses</p>
              </div>
            
            <div className="icon-bubble">⭐</div>
            </div>

            <div className="price-amount">
              $199 <span>/month</span>
            </div>

            <button className="btn-started">
              <span className="text-default">Get Started</span>
              <span className="text-hover">Get Started</span>
            </button>

            <div className="features-box">
              <p><span>✔</span> Unlimited customizable workflows.</p>
              <p><span>✔</span> The Basic Plan expands on our Starter package with additional features and integrations.</p>
              <p><span>✔</span> Advanced ERP integrations with multi-entity support.</p>
            </div>
          </div>

          <div className="price-card">
            <div className="price-card-header">
              <div>
                <h3>Premium</h3>
                <p className="plan-desc">Built to scale with enterprises</p>
              </div>
            
            
            <div className="icon-bubble">🚀</div>
            </div>
            <div className="price-amount">
              $299 <span>/month</span>
            </div>

            <button className="btn-started">
              <span className="text-default">Get Started</span>
              <span className="text-hover">Get Started</span>
            </button>


            <div className="features-box">
              <p><span>✔</span> Automated enterprise workflows provided.</p>
              <p><span>✔</span> The Premium Plan enhances Standard features with AI-driven insights and full scalability.</p>
              <p><span>✔</span> Comprehensive ERP integrations with unlimited support.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
