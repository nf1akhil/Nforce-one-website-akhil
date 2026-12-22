import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalDoc, { type LegalSection } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Terms & Conditions | NForce One",
  description:
    "The terms and conditions that govern your use of NForce One's website and services.",
};

const SECTIONS: LegalSection[] = [
  {
    heading: "Acceptance of Terms",
    body: [
      `By using NForce One, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions, as well as our Privacy Policy. These Terms apply to all users of the platform, including visitors, registered users, and any others who access NForce One.`,
    ],
  },
  {
    heading: "Use of Services",
    intro: `To ensure the platform operates smoothly and legally, we require users to adhere to certain rules and conditions regarding access and use of NForce One. Below are the guidelines that you must follow:`,
    items: [
      {
        term: "Eligibility",
        text: `You must be at least 13 years of age to use NForce One. If you are under the age of 13, you are not permitted to access or use the platform.`,
      },
      {
        term: "Account Creation",
        text: `To access certain features of NForce One, you may be required to create an account. You are responsible for maintaining the confidentiality of your account information, including your password, and for all activities that occur under your account.`,
      },
      {
        term: "Prohibited Activities",
        text: `You agree not to misuse NForce One's services. This includes but is not limited to:`,
        bullets: [
          `Using NForce One for unlawful purposes or promoting illegal activities.`,
          `Attempting to gain unauthorized access to our systems or other users' accounts.`,
          `Uploading harmful content such as viruses or other malicious software.`,
          `Harassing, threatening, or defaming other users.`,
        ],
      },
    ],
  },
  {
    heading: "User Content",
    intro: `NForce One allows you to submit and display content. To clarify ownership and responsibilities, we outline how user-generated content is treated below:`,
    items: [
      {
        term: "Ownership",
        text: `You retain ownership of any content you submit, post, or display on NForce One, including messages, images, and other data ("User Content"). By submitting content, you grant NForce One a non-exclusive, royalty-free, worldwide license to use, store, display, and distribute your User Content for the purpose of operating and improving the platform.`,
      },
      {
        term: "Responsibility",
        text: `You are solely responsible for your User Content and any consequences of submitting it. NForce One reserves the right to remove or modify User Content that violates these Terms or any applicable laws.`,
      },
    ],
  },
  {
    heading: "Intellectual Property",
    intro: `We respect intellectual property rights, both our own and those of others. This section explains how you may use our proprietary materials and what limitations apply:`,
    items: [
      {
        term: "Ownership",
        text: `NForce One and its associated content, including but not limited to software, trademarks, logos, and designs, are owned by NForce One or its licensors and are protected by intellectual property laws.`,
      },
      {
        term: "Restrictions",
        text: `You may not copy, modify, distribute, or create derivative works of any part of NForce One without our prior written permission. You may not reverse engineer, decompile, or disassemble the software used in NForce One.`,
      },
    ],
  },
  {
    heading: "Termination",
    body: [
      `NForce One reserves the right to suspend or terminate your access to the platform at any time and for any reason, including if you violate these Terms or engage in prohibited activities. Upon termination, all rights and licenses granted to you under these Terms will cease immediately.`,
    ],
  },
  {
    heading: "Disclaimers",
    intro: `To clarify the limits of NForce One's responsibilities, we provide the following disclaimers about the services we offer:`,
    items: [
      {
        term: "No Warranty",
        text: `NForce One is provided "as is" and "as available," without warranties of any kind, either express or implied. We do not guarantee that the platform will be uninterrupted, secure, or error-free. Use of NForce One is at your own risk.`,
      },
      {
        term: "Accuracy of Information",
        text: `While NForce One strives to provide accurate and helpful information, we do not guarantee the accuracy, completeness, or usefulness of any content or information on the platform.`,
      },
    ],
  },
  {
    heading: "Limitation of Liability",
    body: [
      `To the fullest extent permitted by law, NForce One and its affiliates, directors, employees, or partners shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising from your use of the platform or these Terms.`,
    ],
  },
  {
    heading: "Changes to Terms",
    body: [
      `NForce One reserves the right to modify or update these Terms at any time. Any changes will be posted on this page, and the updated date will be reflected at the top. Your continued use of the platform after any modifications constitutes acceptance of the updated Terms.`,
    ],
  },
  {
    heading: "Governing Law",
    body: [
      `These Terms and your use of NForce One shall be governed by and construed in accordance with the laws of the United States of America, without regard to its conflict of law provisions.`,
    ],
  },
  {
    heading: "Contact Us",
    body: [
      `If you have any questions or concerns about these Terms and Conditions, please get in touch with us.`,
    ],
    link: { text: "Contact NForce One", href: "/contact" },
  },
];

export default function TermsPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <LegalDoc
        title="Terms & Conditions"
        updated="Oct 15, 2024"
        sections={SECTIONS}
      />
      <Footer />
    </main>
  );
}
