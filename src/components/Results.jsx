import React from "react";
import { ArrowUpRight } from "lucide-react";
import { photos, whatsappUrl } from "../data/siteData.js";

export default function Results() {
  return (
    <section className="results wrap">
      <div className="results-image"><img src={photos.team} alt="Gym members training together" /></div>
      <div className="results-copy">
        <p className="eyebrow">STRONGER TOGETHER</p>
        <h2>REAL RESULTS,<br />REAL PEOPLE.</h2>
        <h3>YOUR TRANSFORMATION STARTS HERE.</h3>
        <p>Build a routine, find your community, and celebrate every step of your progress. Your next chapter starts with one decision.</p>
        <a className="lime-btn" href={whatsappUrl()}>SEE SUCCESS STORIES <ArrowUpRight size={16} /></a>
      </div>
      <div className="results-stats">
        <b>01</b><span>SHOW UP</span>
        <b>02</b><span>PUT IN THE WORK</span>
        <b>03</b><span>OWN YOUR PROGRESS</span>
      </div>
    </section>
  );
}
