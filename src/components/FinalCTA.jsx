import React from "react";
import { ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "../data/siteData.js";

export default function FinalCTA() {
  return (
    <section className="final-cta wrap">
      <p className="eyebrow">YOUR NEXT CHAPTER STARTS NOW</p>
      <h2>START YOUR NEXT<br /><em>CHAPTER.</em></h2>
      <p>Unlock your potential. Build strength. Become your strongest self.</p>
      <a className="lime-btn" href={whatsappUrl()}>CLAIM YOUR FREE TRIAL <ArrowUpRight size={16} /></a>
    </section>
  );
}
