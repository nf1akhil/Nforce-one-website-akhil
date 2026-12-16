import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactView from "@/components/ContactView";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | NForce One",
  description:
    "Tell us what you're trying to solve. Discuss a project, AI solutions, Quality Engineering, telecom transformation or our products with NForce One — US and India offices.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <ContactView />
      <Footer />
    </main>
  );
}
