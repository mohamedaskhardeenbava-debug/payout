import React from "react";
import "./Blog.css";
import img2 from './2.avif'
import img3 from './3.avif'

export default function Blog() {
  const posts = [
    {
      title: "Harnessing SaaS for Financial Resilience",
      desc: "Budgeting, reporting, compliance, strengthening operational strategy.",
      img: "https://cdn.prod.website-files.com/689cff5440636e859343e173/68b17712eb0be2835a2b6190_Rectangle%204522.avif"
    },
    {
      title: "Driving Growth Through SaaS Innovation",
      desc: "Cash flow, automation, compliance, optimizing financial strategy.",
      img: img2
    },
    {
      title: "Maximizing Efficiency in Operations",
      desc: "Cash flow, taxes, bookkeeping, scaling a business financially.",
      img: img3
    }
  ];

  return (
    <section className="blog-section">
      <div className="blog-wrapper">

        <div className="blog-tags">
          <span className="tag-default">Articles</span>
          <span className="tag-active">Payouti</span>
        </div>

        <h2 className="blog-title">Latest Insights in Personal Finance</h2>
        <p className="blog-subtext">
          Stay updated with practical money tips, investing strategies, and
          financial planning advice to help you achieve your goals.
        </p>

        <div className="blog-grid">
          {posts.map((p, i) => (
            <div className="blog-card" key={i}>
              <div className="blog-card-inner">
                <img src={p.img} alt="post" className="blog-img" />
                <div className="blog-content">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <button className="read-started">
                    <span className="read-default">Read more</span>
                    <span className="read-hover">Read more</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
