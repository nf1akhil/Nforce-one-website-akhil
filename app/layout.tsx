import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { ReducedMotionBoundary } from "@/components/reducedMotion";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NForce One | One Engineering Team, Multiple Solutions",
  description:
    "We build, test and modernize AI-powered applications, digital platforms and enterprise systems, with Quality Engineering at the core.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

// DIRECTION CONTRACT — emitted as a real HTML comment (first body child) so it
// survives the production build and is auditable, per the impeccable finish rule.
const DIRECTION_CONTRACT = `<!--
DIRECTION CONTRACT — NForce One hero (impeccable, pinned comp build)
THESIS: The Michelangelo "creation" gesture rebuilt for engineering: a robotic hand
  and a human hand almost touching = machine + craft as one team. Refuses the generic
  SaaS card grid; the artwork IS the argument.
OWN-WORLD: Off-white #F5F5F5 paper, ink #080808, single signal-red #930100. Manrope
  display at tight tracking. Hairline 1px separators, outline icons, thin orbital SVG +
  four-point stars. No gradient decoration, no cards.
STORY: Visitor grasps "one team, many solutions", trusts the Quality Engineering core,
  and can act via "Talk to an Expert".
FIRST VIEWPORT: Nav (NF1 / NForce One / center links / black pill). Centered eyebrow +
  two-line headline ("Solutions" red) + subcopy over edge-to-edge monochrome hands
  meeting at center. Capabilities strip then metrics strip anchor the base. Primary
  action top-right.
FORM: Pinned reference comp (public/images/hero-refernce.png); no concept roll because a
  user-pinned direction beats the roll.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="bg-paper font-sans text-ink antialiased">
        <SmoothScroll />
        <div
          hidden
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }}
        />
        <ReducedMotionBoundary>{children}</ReducedMotionBoundary>
      </body>
    </html>
  );
}
