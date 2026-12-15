import React from "react";
import { coaches, photos } from "../data/siteData.js";

export default function Coaches() {
  return (
    <section className="section wrap" id="coaches">
      <div className="section-head">
        <div><p className="eyebrow">THE PEOPLE BEHIND YOUR PROGRESS</p><h2>MEET OUR COACHES</h2></div>
        <p className="section-note">Experience, energy, and<br />a plan that works for you.</p>
      </div>
      <div className="coach-grid">
        {coaches.map((coach) => (
          <article className="coach-card" key={coach.name}>
            <img src={photos[coach.image]} alt={coach.name} />
            <div className="coach-info">
              <h3>{coach.name}</h3>
              <p>{coach.role}</p>
              <span>COACH / FITNESS</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
