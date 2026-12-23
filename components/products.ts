import {
  ShieldCheck,
  Trophy,
  Zap,
  ListChecks,
  Eye,
  Clock,
  Shirt,
  type LucideIcon,
} from "lucide-react";

export type ProductStep = { title: string; body: string };

export type Product = {
  slug: string;
  name: string;
  /** Short one-liner shown on the home card by default. */
  short: string;
  /** One-line value proposition, used as the product page hero subtitle. */
  tagline: string;
  /** 3–4 line description revealed when hovering a home card. */
  hoverBlurb: string;
  icon: LucideIcon;
  image: string;
  /** A live external site, when the product has one. */
  externalUrl?: string;
  /** Lead paragraphs on the product page. */
  overview: string[];
  /** Optional ordered "how it works" steps. */
  steps?: ProductStep[];
  /** Optional feature highlights. */
  features?: string[];
  /** Optional short "built with" line. */
  builtWith?: string;
  /** Content still pending real detail. */
  comingSoon?: boolean;
};

/**
 * NForce One's own-built products. This is the single source of truth: the home
 * marquee (InnovationProducts), the capabilities products grid (ProductsGrid)
 * and the individual product pages (app/products/[slug]) all read from here.
 * Media are the house stand-in vector graphics until real screenshots land.
 */
export const PRODUCTS: Product[] = [
  {
    slug: "qforce-ai",
    name: "QForce AI",
    short: "Agentic AI quality platform.",
    tagline:
      "Agentic AI quality intelligence that turns requirements into release confidence.",
    hoverBlurb:
      "NForce One's agentic AI platform for quality engineering. It turns requirements into tests, automation and performance runs with full evidence packs, then gives leaders risk scores and clear Go/No-Go release decisions.",
    icon: ShieldCheck,
    image: "/images/products/qforce-ai.svg",
    externalUrl: "https://qa.qforce.nforceone.ai/login?next=%2Fplatform",
    overview: [
      "QForce AI is an agentic AI quality intelligence platform that turns requirements into release confidence. Its AI agents generate test cases, create and run UI, API and performance automation, and capture complete execution evidence.",
      "It reads defects, risk and coverage across all your projects, and gives clear Go/No-Go release recommendations. It also validates AI systems such as chatbots and RAG apps for hallucinations, prompt regressions and guardrails, with human review and audit trails on every important AI output.",
    ],
    features: [
      "AI agents generate test cases from requirements",
      "UI, API and performance automation, created and run",
      "Complete execution evidence on every run",
      "Defect, risk and coverage read across all projects",
      "Clear Go/No-Go release recommendations",
      "Validates chatbots and RAG apps for hallucinations and prompt regressions",
      "Human review and audit trails on important AI output",
    ],
  },
  {
    slug: "nforce-arena",
    name: "NForce Arena",
    short: "Tournament management application.",
    tagline: "Tournament management, end to end.",
    hoverBlurb:
      "A comprehensive tournament management platform for sports operations, team management, player registration and match coordination, with role-based experiences for players, organizers, admins and more.",
    icon: Trophy,
    image: "/images/products/nforce-arena.svg",
    externalUrl: "https://arena.nforceone.ai/",
    overview: [
      "NForce Arena is a comprehensive tournament management platform that streamlines sports tournament operations, team management, player registrations and match coordination.",
      "It delivers responsive, role-based experiences for Players, Organizers, Admins, Managers, Ground Owners and Umpires, across desktop and mobile.",
    ],
    features: [
      "Role-based experiences for six user types",
      "Team management and player registrations",
      "Match coordination and scheduling",
      "Responsive, mobile-ready interfaces",
    ],
  },
  {
    slug: "aiktra",
    name: "AIKTRA",
    short: "Assistant platform & software management tools.",
    tagline: "Assistant platform and software management tools.",
    hoverBlurb:
      "An assistant platform with software management tools. A fuller description of AIKTRA is on the way.",
    icon: Zap,
    image: "/images/products/aiktra.svg",
    externalUrl: "https://aiktra-new-ui.vercel.app/",
    overview: [
      "AIKTRA is an assistant platform with software management tools.",
    ],
    comingSoon: true,
  },
  {
    slug: "nforce-traction",
    name: "NForce Traction",
    short: "Keep track of all your tasks.",
    tagline: "Create, assign and track action items with ease.",
    hoverBlurb:
      "A web-based project and action-item management platform. Teams create, assign and track action items, with project tracking, task management, progress updates and notifications that keep work visible.",
    icon: ListChecks,
    image: "/images/products/nforce-traction.svg",
    externalUrl: "https://tracktion.nforceone.ai/my-items",
    overview: [
      "NForce Traction is a web-based project and action item management platform. It helps teams create, assign and track action items efficiently.",
      "It provides project tracking, task management, progress updates and notifications, improving team collaboration, work visibility and overall productivity.",
    ],
    features: [
      "Create, assign and track action items",
      "Project tracking",
      "Task management",
      "Progress updates",
      "Notifications",
    ],
  },
  {
    slug: "nforce-sync",
    name: "NForce Sync",
    short: "Employee work visibility, kept in sync.",
    tagline: "Workforce management and approvals, kept in sync.",
    hoverBlurb:
      "Employees log daily work as EOD reports and submit project status; leads, managers and admins review, approve, reject and escalate. The full report lifecycle, with dashboards, analytics and a complete audit trail.",
    icon: Eye,
    image: "/images/products/nforce-sync.svg",
    externalUrl: "https://sync.nforceone.ai/dashboard",
    overview: [
      "NForce Sync is a web-based workforce management and approval platform. Employees use it to log daily work (EOD reports) and submit project status reports. Team Leads, Project Managers, Reporting Managers and Admins then review, approve, reject and escalate those submissions.",
      "It supports the full lifecycle of a report: submission, project-wise approval routing, clarification and blocker discussions, rejection and resubmission, escalation, and reporting, across six roles from Employee to Super Admin.",
    ],
    features: [
      "EOD reports and project status submissions",
      "Project-wise approval routing",
      "Clarification and blocker discussions",
      "Rejection, resubmission and escalation",
      "Dashboards with utilization and missing-report analytics",
      "Excel exports, notifications and a full audit trail",
    ],
    builtWith:
      "React and TypeScript, Java Spring Boot REST APIs, and PostgreSQL with versioned schema migrations.",
  },
  {
    slug: "nforce-pulse",
    name: "NForce Pulse",
    short: "Keep track of employee timesheets.",
    tagline: "Timesheets, submissions and approvals in one place.",
    hoverBlurb:
      "Employees log daily or weekly hours against projects, then submit with one click. Managers review and approve or send back with a comment, while admins get live dashboards and ready-made reports.",
    icon: Clock,
    image: "/images/products/nforce-pulse.svg",
    externalUrl: "https://pulse.nforceone.ai/login/",
    overview: [
      "NForce Pulse keeps employee timesheets simple and accountable, from logging hours to approvals and reporting, all in one place.",
    ],
    steps: [
      {
        title: "Log your time",
        body: "Employees add their daily or weekly hours against projects in one simple timesheet.",
      },
      {
        title: "Submit for approval",
        body: "When the week is done, they submit it with one click. Managers get notified right away.",
      },
      {
        title: "Review and approve",
        body: "Managers check the hours, then approve them or send them back with a comment.",
      },
      {
        title: "Track and report",
        body: "Admins see live dashboards and download ready-made reports for projects, teams and employees.",
      },
    ],
  },
  {
    slug: "modozo",
    name: "Modozo",
    short: "Fashion design-to-delivery management.",
    tagline: "Manage the complete garment production lifecycle.",
    hoverBlurb:
      "A fashion-tech platform that connects brands, designers, sourcing, vendors, tech and QA on a single workflow, replacing Excel sheets, emails and phone calls with one centralized process.",
    icon: Shirt,
    image: "/images/products/modozo.svg",
    externalUrl: "https://www.modozo.fashion/",
    overview: [
      "Modozo is a fashion-tech platform used to manage the complete garment production lifecycle. It connects brands, designers, sourcing teams, vendors, tech teams and QA teams on a single platform.",
      "It reduces manual tracking through Excel sheets, emails and phone calls by providing one centralized workflow, from assortment planning all the way to dispatch.",
    ],
    steps: [
      {
        title: "Plan & design",
        body: "The brand manager creates the assortment plan; designers create line sheets and tech packs, and the brand approves the designs.",
      },
      {
        title: "Cost & source",
        body: "The brand manager sets target cost and final quantity; the sourcing team provides estimation costing and vendor onboarding.",
      },
      {
        title: "Quote & approve",
        body: "Vendors review approved tech packs and submit quotations, and sourcing approves the vendor quotation.",
      },
      {
        title: "Sample & validate",
        body: "Vendors upload Pantone, print strike, pre-production sample, FPT and GPT; designers approve samples and the tech team validates measurements for fit approval.",
      },
      {
        title: "Produce & track",
        body: "Vendors schedule the PPM with QA, QA approves production readiness, bulk production begins, and progress is tracked PO-wise in order status.",
      },
      {
        title: "Inspect & dispatch",
        body: "QA performs the final inspection, and the vendor uploads dispatch and invoice details.",
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
