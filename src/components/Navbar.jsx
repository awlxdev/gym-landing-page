import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { gym, whatsappUrl } from "../data/siteData.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const nav = [["Programs", "#programs"], ["Coaches", "#coaches"], ["Membership", "#membership"], ["About", "#about"]];

  return (
    <header className="navbar wrap">
      <a className="brand" href="#">
        <span className="brand-mark">{gym.initials}</span>
        <span>{gym.name.split(" ")[0]}<br />{gym.name.split(" ").slice(1).join(" ")}</span>
      </a>
      <nav className={open ? "nav-links show" : "nav-links"}>
        {nav.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="mobile-join" href={whatsappUrl()}>Join the Gym <ArrowUpRight size={15} /></a>
      </nav>
      <a className="join-btn desktop-join" href={whatsappUrl()}>Join the Gym <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
