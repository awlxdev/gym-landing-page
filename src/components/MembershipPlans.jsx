import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { plans, whatsappUrl } from "../data/siteData.js";

export default function MembershipPlans() {
  return (
    <section className="section wrap" id="membership">
      <div className="section-head centered">
        <div><p className="eyebrow">INVEST IN YOURSELF</p><h2>MEMBERSHIP PLANS</h2></div>
        <p className="section-note">Choose your plan. Start your journey.</p>
      </div>
      <div className="plan-grid">
        {plans.map((plan) => (
          <article className={plan.featured ? "plan-card featured" : "plan-card"} key={plan.name}>
            {plan.featured && <div className="popular">MOST POPULAR</div>}
            <p className="plan-type">{plan.name}</p>
            <div className="price"><strong>{plan.price}</strong><span>/ month</span></div>
            <ul>{plan.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
            <a className={plan.featured ? "lime-btn" : "outline-btn"} href={whatsappUrl()}>SELECT PLAN <ArrowUpRight size={15} /></a>
          </article>
        ))}
      </div>
    </section>
  );
}
