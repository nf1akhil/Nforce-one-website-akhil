import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Careers — NForce One",
  description: "Careers at NForce One — open roles and life on the team. Page coming soon.",
};

export default function CareersPage() {
  return (
    <ComingSoon
      title="Careers"
      blurb="Open roles and life at NForce One are on their way. In the meantime, explore the engineering work our teams do."
    />
  );
}
