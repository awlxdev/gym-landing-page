import React from "react";
import { testimonials } from "../data/siteData.js";

export default function Testimonials() {
  return (
    <section className="section wrap">
      <div className="section-head centered">
        <div><p className="eyebrow">DON'T TAKE OUR WORD FOR IT</p><h2>MEMBER TESTIMONIALS</h2></div>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <article className="testimonial" key={item.name}>
            <div className="stars">★★★★★</div>
            <p>{item.quote}</p>
            <div className="member">
              <span className="avatar">{item.name[0]}</span>
              <div><b>{item.name}</b><small>{item.since}</small></div>
              <span className="quote-no">0{index + 1}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
