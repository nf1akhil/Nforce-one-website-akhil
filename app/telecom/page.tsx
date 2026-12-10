import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Telecom — NForce One",
  description: "NForce One telecom engineering and OSS/BSS capabilities. Page coming soon.",
};

export default function TelecomPage() {
  return (
    <ComingSoon
      title="Telecom"
      blurb="Our telecom engineering and OSS/BSS capabilities page is on its way. In the meantime, explore what we build, test and modernize."
    />
  );
}
