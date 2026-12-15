import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import TrainingPrograms from "./components/TrainingPrograms.jsx";
import Coaches from "./components/Coaches.jsx";
import Results from "./components/Results.jsx";
import MembershipPlans from "./components/MembershipPlans.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrainingPrograms />
      <Coaches />
      <Results />
      <MembershipPlans />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </>
  );
}
