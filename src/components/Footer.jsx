import React from "react";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { gym, whatsappUrl } from "../data/siteData.js";

export default function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-top">
        <a className="brand" href="#"><span className="brand-mark">{gym.initials}</span><span>{gym.name.split(" ")[0]}<br />{gym.name.split(" ").slice(1).join(" ")}</span></a>
        <p>BUILT BY DISCIPLINE.<br />BACKED BY COMMUNITY.</p>
        <div className="socials">
          <a href={gym.instagram} aria-label="Instagram"><Instagram /></a>
          <a href={gym.facebook} aria-label="Facebook"><Facebook /></a>
          <a href={gym.youtube} aria-label="Youtube"><Youtube /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 {gym.name}. ALL RIGHTS RESERVED.</span>
        <div><a href="#programs">PROGRAMS</a><a href="#membership">MEMBERSHIP</a><a href={whatsappUrl()}>CONTACT</a></div>
      </div>
    </footer>
  );
}
