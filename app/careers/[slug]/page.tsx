import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import JobDetailView from "@/components/JobDetailView";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { ROLES, getRole } from "@/components/careersData";

export function generateStaticParams() {
  return ROLES.map((role) => ({ slug: role.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const role = getRole(params.slug);
  if (!role) return { title: "Role not found | NForce One" };
  return {
    title: `${role.title} | Careers | NForce One`,
    description: role.blurb,
  };
}

export default function JobPage({ params }: { params: { slug: string } }) {
  const role = getRole(params.slug);
  if (!role) notFound();

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <JobDetailView role={role} />
      <ContactCTA secondary={{ label: "See all openings", href: "/careers" }} />
      <Footer />
    </main>
  );
}
