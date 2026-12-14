import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Contact | NForce One",
  description: "Contact NForce One. Full contact page coming soon; reach us at 1-800-356-8933.",
};

export default function ContactPage() {
  return (
    <ComingSoon
      title="Contact"
      blurb="Our full contact page is on its way. In the meantime, reach us at 1-800-356-8933, or explore what we build, test and modernize."
    />
  );
}
