import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutView from "@/components/AboutView";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About | NForce One",
  description:
    "Built on engineering experience, focused on what comes next. NForce One is an enterprise technology partner with 20+ years of Quality Engineering, now spanning AI, Digital Engineering and enterprise platforms across the US and India.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <AboutView />
      <ContactCTA
        secondary={{ label: "Explore Our Capabilities", href: "/capabilities" }}
      />
      <Footer />
    </main>
  );
}
