import React from "react";
import { ArrowUpRight } from "lucide-react";
import { photos, whatsappUrl } from "../data/siteData.js";

export default function Hero() {
  return (
    <section className="hero wrap" id="about">
      <div className="hero-image" style={{ backgroundImage: `linear-gradient(90deg,rgba(9,13,12,.05),rgba(9,13,12,.3)),url(${photos.hero})` }} />
      <div className="hero-copy">
        <p className="eyebrow"><span /> TRAIN WITH PURPOSE</p>
        <h1>BUILT BY<br /><em>DISCIPLINE.</em></h1>
        <p className="hero-sub">Train with purpose. Get stronger every day.</p>
        <div className="hero-actions">
          <a className="lime-btn" href="#membership">EXPLORE MEMBERSHIPS <ArrowUpRight size={16} /></a>
          <a className="text-link" href="#programs">DISCOVER PROGRAMS</a>
        </div>
      </div>
      <div className="hero-index"><b>01</b><span /> FITNESS / PERFORMANCE</div>
    </section>
  );
}
