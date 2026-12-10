import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "About — NForce One",
  description: "About NForce One — who we are and how we work. Page coming soon.",
};

export default function AboutPage() {
  return (
    <ComingSoon
      title="About"
      blurb="More about NForce One — who we are and how we work — is on its way. In the meantime, explore what we build, test and modernize."
    />
  );
}
