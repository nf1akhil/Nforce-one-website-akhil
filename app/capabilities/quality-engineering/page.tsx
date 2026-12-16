import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import QualityEngineeringView from "@/components/QualityEngineeringView";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Quality Engineering & AI Assurance | NForce One",
  description:
    "Quality Engineering for software and AI you can trust. Comprehensive testing, automation and AI assurance — from functional, performance and Pega/SAP testing to LLM evaluation, RAG and hallucination testing, and agentic AI testing.",
};

export default function QualityEngineeringPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <QualityEngineeringView />
      <ContactCTA secondary={{ label: "All Capabilities", href: "/capabilities" }} />
      <Footer />
    </main>
  );
}
