import React, { useState } from "react";
import "./Faq.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const data = [
    {
      q: "What makes your SaaS platform different from others on the market?",
      a: "Our platform offers unparalleled real-time analytics, intuitive interfaces, and customizable features designed specifically for financial management. We prioritize user experience and efficiency, ensuring that our solution adapts to your unique needs."
    },
    {
      q: "How secure is the data stored within your SaaS platform?",
      a: "We implement bank-grade encryption, multi-factor authentication, and continuous monitoring to ensure maximum protection. Your sensitive financial data remains safe, private, and compliant with global standards."
    },
    {
      q: "Can your platform integrate with existing financial tools and systems?",
      a: "Absolutely. Our solution seamlessly connects with leading accounting software, ERP systems, and payment processors, providing a unified financial ecosystem without disrupting your current workflow."
    },
    {
      q: "What level of customer support do you provide for new users?",
      a: "We offer 24/7 multilingual support, guided onboarding, and dedicated account managers. Our team ensures that every client receives timely assistance to maximize efficiency and confidence in the platform."
    },
    {
      q: "Is the platform scalable for growing businesses and enterprises?",
      a: "Yes, our SaaS solution is designed to grow with you. From startups to global enterprises, we provide flexible plans, advanced features, and robust infrastructure that scale effortlessly as your needs evolve."
    }
  ];

  const toggle = (i) => {
    setOpenIndex(i === openIndex ? null : i);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        
        <div className="faq-header">
          <div className="tag">FAQ’s</div>
          <div className="tag green">Payouti</div>
          <h2>Frequently asked questions</h2>
          <p>
            Explore the answers to common queries, and if you don’t find what you’re looking for,
            our support team is always ready to assist you.
          </p>
        </div>

        <div className="faq-items">
          {data.map((item, i) => (
            <div key={i} className={`faq-block ${openIndex === i ? "open" : ""}`}>
              
              <button className="faq-question" onClick={() => toggle(i)}>
                <span>{item.q}</span>
                <span className={`arrow ${openIndex === i ? "open" : ""}`}></span>
              </button>

              <div className={`faq-answer-wrapper ${openIndex === i ? "open" : ""}`}>
                <p className="faq-answer">{item.a}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
