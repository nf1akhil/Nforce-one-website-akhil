import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CapabilitiesView from "@/components/CapabilitiesView";
import ServicesGrid from "@/components/ServicesGrid";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Capabilities | NForce One",
  description:
    "Four capabilities that build, test and modernize enterprise technology: AI & Agentic Solutions, Quality Engineering & AI Assurance, Digital Engineering, and Data, Cloud & Enterprise Platforms.",
};

export default function CapabilitiesPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <CapabilitiesView />
      <ServicesGrid />
      <ContactCTA
        secondary={{ label: "Explore Our Capabilities", href: "#capabilities-list" }}
      />
      <Footer />
    </main>
  );
}
