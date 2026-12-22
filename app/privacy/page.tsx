import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalDoc, { type LegalSection } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Privacy Policy | NForce One",
  description:
    "How NForce One collects, uses, shares and protects your information.",
};

const SECTIONS: LegalSection[] = [
  {
    heading: "Information We Collect",
    intro: `We collect information to operate, provide and improve our services. The types of information we collect include:`,
    items: [
      {
        term: "Personal Information",
        text: `We may collect personal details like your name, email address, phone number, and payment information to process transactions, provide customer support, and offer personalized experiences.`,
      },
      {
        term: "Device and Usage Data",
        text: `We automatically gather data on how you interact with our services, including your IP address, device type, operating system, browser type, and site navigation.`,
      },
      {
        term: "Cookies and Tracking Technologies",
        text: `We use cookies and similar technologies to enhance your experience, remember preferences, and analyze site traffic. You can manage cookie settings through your browser.`,
      },
    ],
  },
  {
    heading: "How We Use Your Information",
    intro: `We use your information to enhance your experience and improve our services:`,
    items: [
      {
        term: "Service Delivery",
        text: `Your data helps us provide personalized responses, suggestions, and other features of NForce One.`,
      },
      {
        term: "Improvement and Development",
        text: `We analyze usage data to improve NForce One's features and functionality.`,
      },
      {
        term: "Customer Support",
        text: `If you contact us for support, we may use your information to address and resolve your concerns.`,
      },
      {
        term: "Security",
        text: `We use information to maintain the safety and security of NForce One, including monitoring for suspicious activities and improving fraud detection.`,
      },
    ],
  },
  {
    heading: "Data Sharing and Disclosure",
    intro: `We do not sell or rent your personal information to third parties. However, we may share data under the following circumstances:`,
    items: [
      {
        term: "Service Providers",
        text: `We may share your data with third-party vendors who assist in operating NForce One or improving the services, such as hosting, analytics, or customer support.`,
      },
      {
        term: "Legal Requirements",
        text: `We may disclose information if required to do so by law or in response to valid legal requests.`,
      },
      {
        term: "Business Transfers",
        text: `In the event of a merger, acquisition, or asset sale, your information may be transferred.`,
      },
    ],
  },
  {
    heading: "Data Security",
    body: [
      `We take reasonable measures to protect your data from unauthorized access, disclosure, or alteration. However, no online service is entirely secure, and we cannot guarantee the absolute security of your information.`,
    ],
  },
  {
    heading: "Your Data Rights",
    intro: `You have rights regarding your personal information, including:`,
    items: [
      { term: "Access", text: `You may request access to the data we hold about you.` },
      {
        term: "Correction",
        text: `If your data is inaccurate, you can request corrections.`,
      },
      {
        term: "Deletion",
        text: `You can request the deletion of your personal information, subject to legal obligations.`,
      },
      {
        term: "Opt-Out",
        text: `You can opt out of data collection for certain uses like personalized marketing.`,
      },
    ],
  },
  {
    heading: "Third-Party Links",
    body: [
      `NForce One may contain links to third-party websites or services. We are not responsible for the privacy practices or content of those external sites.`,
    ],
  },
  {
    heading: "Children's Privacy",
    body: [
      `NForce One is not intended for use by individuals under the age of 13. We do not knowingly collect personal information from children. If we learn that we have collected data from a child without parental consent, we will take steps to delete that information.`,
    ],
  },
  {
    heading: "Changes to This Privacy Policy",
    body: [
      `We may update this Privacy Policy from time to time. Any changes will be posted on this page, and the updated date will be reflected at the top. We encourage you to review this policy periodically to stay informed about how we protect your information.`,
    ],
  },
  {
    heading: "Contact Us",
    body: [
      `If you have any questions or concerns about this Privacy Policy or NForce One's data practices, please get in touch with us.`,
    ],
    link: { text: "Contact NForce One", href: "/contact" },
  },
];

export default function PrivacyPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <LegalDoc
        title="Privacy Policy"
        updated="Oct 28, 2024"
        sections={SECTIONS}
        closing="By using NForce One, you agree to the terms outlined in this Privacy Policy."
      />
      <Footer />
    </main>
  );
}
