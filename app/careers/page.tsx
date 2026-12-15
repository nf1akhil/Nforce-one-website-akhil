import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CareersView from "@/components/CareersView";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Careers | NForce One",
  description:
    "Build things that have to work. Engineering careers at NForce One across AI, Quality Engineering and Digital Engineering, with teams in the US and India.",
};

export default function CareersPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <CareersView />
      <ContactCTA secondary={{ label: "See Open Roles", href: "/careers#open-roles" }} />
      <Footer />
    </main>
  );
}
