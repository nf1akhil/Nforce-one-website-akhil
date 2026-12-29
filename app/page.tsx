"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import SharedHand from "@/components/SharedHand";
import AboutHero from "@/components/AboutHero";
import TechStackBand from "@/components/TechStackBand";
import WorkingWith from "@/components/WorkingWith";
import NForcePerspectives from "@/components/NForcePerspectives";
import InnovationServices from "@/components/InnovationServices";
import WhyNForceOne from "@/components/WhyNForceOne";
import TelecomHighlight from "@/components/TelecomHighlight";
import DeliveryModel from "@/components/DeliveryModel";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  const aboutRef = useRef<HTMLElement>(null);

  // Single scroll driver for the Capabilities → About handoff, shared by the
  // robot's exit (SharedHand) and the About entrance (AboutHero) so they move
  // in lockstep: progress 0 when About reaches the top of the viewport (after
  // Capabilities is fully seen) → 1 across the pinned hold.
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      {/* Hero + Capabilities share one robotic hand: it sits in a sticky layer
          behind them (SharedHand) and rides down as the user scrolls. */}
      <div className="relative">
        <SharedHand progress={scrollYProgress} />
        <Hero />
        <Capabilities />
      </div>
      {/* About → How we work — as it pins, the robot slides out to the left and
          the human hand points at three thumbnails, which then zoom open into
          full-size cards, all in one continuous pinned scene. */}
      <AboutHero sectionRef={aboutRef} progress={scrollYProgress} />
      {/* Tech stack orbit for phones and tablets; from xl it lives inside AboutHero. */}
      <TechStackBand />
      {/* We are working with — client logo strip right after Our Evolution.
          Honest wordmark placeholders until real client logos are supplied. */}
      <WorkingWith />
      {/* Services — NForce One's services across the software lifecycle, shown
          as a marquee of cards, each opening its own service page. */}
      <InnovationServices />
      {/* Appended homepage sections from the redesign brief (home page outline).
          Case studies & testimonials ship as honest "pending" scaffolds until
          approved client content is supplied. */}
      <WhyNForceOne />
      {/* NForce Perspectives — knowledge-sharing culture, shown as a split
          editorial intro beside a wall of auto-scrolling sample post cards
          (placeholders until real social graphics land). */}
      <NForcePerspectives />
      <TelecomHighlight />
      <DeliveryModel />
      <Testimonials />
      <ContactCTA
        secondary={{ label: "Explore Our Capabilities", href: "/capabilities" }}
      />
      <Footer />
    </main>
  );
}
