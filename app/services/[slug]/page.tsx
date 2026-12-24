import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import ServiceView from "@/components/ServiceView";
import { SERVICES, getService } from "@/components/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getService(params.slug);
  if (!service) return { title: "Service | NForce One" };
  return {
    title: `${service.name} | NForce One`,
    description: service.tagline,
  };
}

export default function ServicePage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getService(params.slug);
  if (!service) notFound();

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <ServiceView service={service} />
      <ContactCTA
        secondary={{ label: "Explore Our Capabilities", href: "/capabilities" }}
      />
      <Footer />
    </main>
  );
}
