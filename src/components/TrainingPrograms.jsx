import React from "react";
import { ArrowUpRight } from "lucide-react";
import { photos, programs, whatsappUrl } from "../data/siteData.js";

export default function TrainingPrograms() {
  return (
    <section className="section wrap" id="programs">
      <div className="section-head">
        <div><p className="eyebrow">FIND YOUR EDGE</p><h2>TRAINING PROGRAMS</h2></div>
        <p className="section-note">Find the training style that<br />moves you forward.</p>
      </div>
      <div className="program-grid">
        {programs.map((program) => (
          <article className="program-card" key={program.name}>
            <div className="card-photo">
              <img src={photos[program.image]} alt={program.name} />
              <span>{program.number}</span>
            </div>
            <div className="card-body">
              <h3>{program.name}</h3>
              <p>{program.description}</p>
              <a href={whatsappUrl()}>Learn More <ArrowUpRight size={13} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
