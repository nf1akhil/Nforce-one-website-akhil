import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import TelecomView from "@/components/TelecomView";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Telecom | NForce One",
  description:
    "Engineering the systems telecom companies depend on. Deep domain experience across OSS/BSS, telecom Quality Engineering, AI & customer experience, network and field operations, and telecom data and analytics.",
};

export default function TelecomPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <TelecomView />
      <ContactCTA
        secondary={{ label: "Explore Our Capabilities", href: "/capabilities" }}
      />
      <Footer />
    </main>
  );
}
