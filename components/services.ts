import {
  ShieldCheck,
  Code2,
  BrainCircuit,
  Workflow,
  ClipboardCheck,
  Infinity as InfinityIcon,
  Database,
  BarChart3,
  Layers,
  Smartphone,
  Bot,
  Headset,
  type LucideIcon,
} from "lucide-react";

export type ServiceStep = { title: string; body: string };

export type Service = {
  slug: string;
  name: string;
  /** Short one-liner shown on the home card by default. */
  short: string;
  /** One-line value proposition, used as the service page hero subtitle. */
  tagline: string;
  /** 3–4 line description revealed when hovering a home card. */
  hoverBlurb: string;
  icon: LucideIcon;
  image: string;
  /** Lead paragraphs on the service page. */
  overview: string[];
  /** Optional ordered "how it works" steps. */
  steps?: ServiceStep[];
  /** Optional capability highlights ("what you get"). */
  features?: string[];
};

/**
 * NForce One's services and solutions. This is the single source of truth: the
 * home marquee (InnovationServices), the capabilities services grid
 * (ServicesGrid) and the individual service pages (app/services/[slug]) all read
 * from here. Media are colour stock
 * photographs with one shared grade (cool tones softened); sources are listed in
 * public/images/services/CREDITS.md.
 */
export const SERVICES: Service[] = [
  {
    slug: "quality-assurance",
    name: "Quality Assurance",
    short: "Quality engineering at enterprise scale.",
    tagline:
      "Ship with confidence — quality engineered in, not bolted on at the end.",
    hoverBlurb:
      "End-to-end quality engineering: test strategy, manual and automated testing, performance and release readiness, built into your delivery pipeline so defects are caught early.",
    icon: ShieldCheck,
    image: "/images/services/quality-assurance.webp",
    overview: [
      "Quality Assurance is where NForce One began. We build quality into the delivery process rather than inspecting for it at the end — from test strategy and risk-based planning to automation, performance and release sign-off.",
      "Our engineers embed with your teams to make applications testable by design, scale regression coverage as the product evolves, and give you clear, evidence-backed Go/No-Go decisions on every release.",
    ],
    features: [
      "Test strategy and risk-based planning",
      "Manual, exploratory and automated testing",
      "UI, API and performance test automation",
      "Regression suites that scale with the product",
      "Release readiness and defect reporting",
      "Quality gates integrated into CI/CD",
    ],
  },
  {
    slug: "software-development",
    name: "Software Development",
    short: "Custom software, built to last.",
    tagline: "Custom applications engineered for reliability and scale.",
    hoverBlurb:
      "Full-lifecycle software development — from architecture and APIs to production-grade applications — built by engineers who hold quality as a non-negotiable.",
    icon: Code2,
    image: "/images/services/software-development.webp",
    overview: [
      "We design, build and modernize software end to end: web and backend applications, APIs, microservices and enterprise integrations, delivered by one accountable team.",
      "Our development is grounded in engineering discipline — clean architecture, automated testing and CI/CD from day one — so what we ship is maintainable, observable and ready for production.",
    ],
    features: [
      "Web, backend and full-stack development",
      "API and microservices architecture",
      "Legacy modernization and re-platforming",
      "Clean, documented, testable code",
      "CI/CD and automated quality gates",
      "Cloud-native, scalable by design",
    ],
  },
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    short: "AI and agents, taken to production.",
    tagline: "Practical AI — from model and agent plumbing to products people trust.",
    hoverBlurb:
      "We build and assure AI systems: LLM applications, RAG pipelines and agents, with evaluation, guardrails and human review so AI behaves reliably in production.",
    icon: BrainCircuit,
    image: "/images/services/artificial-intelligence.webp",
    overview: [
      "We help you put AI to work where it genuinely moves the needle — LLM-powered applications, retrieval-augmented generation, and autonomous agents — built end to end and integrated into your workflows.",
      "Because we come from quality engineering, we also assure what we build: evaluating models and agents for accuracy, hallucination and prompt regressions, with guardrails and human review on the outputs that matter.",
    ],
    features: [
      "LLM applications and conversational interfaces",
      "RAG pipelines over your own data",
      "Autonomous and tool-using agents",
      "Model, RAG and agent evaluation",
      "Guardrails, monitoring and human review",
      "Secure, production-ready deployment",
    ],
  },
  {
    slug: "pega-development",
    name: "Pega Development",
    short: "Pega apps and BPM workflows.",
    tagline: "Low-code business process applications on the Pega platform.",
    hoverBlurb:
      "Design and build Pega applications — case management, workflow automation and decisioning — that streamline complex business processes on a low-code foundation.",
    icon: Workflow,
    image: "/images/services/pega-development.webp",
    overview: [
      "We design and develop applications on the Pega platform, turning complex, rule-heavy business processes into streamlined, low-code workflows and case management systems.",
      "From data models and case design to integrations and decisioning, our approach delivers Pega solutions that are configurable, maintainable and built to scale with your operations.",
    ],
    features: [
      "Case management and workflow design",
      "Business rules and decisioning",
      "Data models and system integrations",
      "Low-code application configuration",
      "Performance and guardrail compliance",
      "Upgrades and ongoing enhancement",
    ],
  },
  {
    slug: "pega-testing",
    name: "Pega Testing",
    short: "Testing built for Pega applications.",
    tagline: "Specialized testing and automation for Pega solutions.",
    hoverBlurb:
      "Dedicated QA for Pega: case and workflow validation, rules and decisioning testing, and automation tuned to the platform so your Pega apps stay reliable through every release.",
    icon: ClipboardCheck,
    image: "/images/services/pega-testing.webp",
    overview: [
      "Pega applications carry complex rules, cases and decisioning that general-purpose testing often misses. We provide specialized QA that validates Pega solutions the way they actually behave.",
      "Our team tests case lifecycles, business rules, integrations and UI across versions and upgrades, with automation built for the platform so regressions are caught before they reach users.",
    ],
    features: [
      "Case lifecycle and workflow validation",
      "Business rules and decisioning testing",
      "Integration and API verification",
      "Pega-aware test automation",
      "Upgrade and regression testing",
      "Performance and compliance checks",
    ],
  },
  {
    slug: "devops",
    name: "DevOps",
    short: "CI/CD, automation and reliability.",
    tagline: "Automate delivery and run systems that stay up.",
    hoverBlurb:
      "DevOps engineering that shortens the path to production: CI/CD pipelines, infrastructure as code, observability and cloud automation that make releases fast, safe and repeatable.",
    icon: InfinityIcon,
    image: "/images/services/devops.webp",
    overview: [
      "We build the delivery backbone that gets good software to production safely and often — CI/CD pipelines, infrastructure as code, containerization and automated environments.",
      "With monitoring, alerting and reliability practices built in, your teams ship faster with fewer failures, and you get clear visibility into the health of everything running.",
    ],
    features: [
      "CI/CD pipeline design and automation",
      "Infrastructure as code",
      "Containerization and orchestration",
      "Cloud provisioning and automation",
      "Observability, logging and alerting",
      "Reliability and incident readiness",
    ],
  },
  {
    slug: "database-management",
    name: "Database Management",
    short: "Databases, tuned and dependable.",
    tagline: "Design, optimize and safeguard your data layer.",
    hoverBlurb:
      "Database design, performance tuning, migration and administration across relational and NoSQL systems — kept fast, secure and reliable as your data grows.",
    icon: Database,
    image: "/images/services/database-management.webp",
    overview: [
      "We design and manage the data layer your applications depend on — schema and data modeling, performance tuning, high availability and secure administration across relational and NoSQL systems.",
      "From migrations and upgrades to backups, monitoring and recovery, we keep your databases fast, consistent and protected as volumes and demands increase.",
    ],
    features: [
      "Schema and data modeling",
      "Query and performance optimization",
      "Migrations and version upgrades",
      "High availability and replication",
      "Backup, recovery and monitoring",
      "Security, access control and auditing",
    ],
  },
  {
    slug: "data-analytics",
    name: "Data Analytics",
    short: "Turn data into decisions.",
    tagline: "From raw data to dashboards that drive decisions.",
    hoverBlurb:
      "Analytics engineering that turns scattered data into trusted insight: pipelines, modeling, dashboards and reporting that give your teams numbers they can act on.",
    icon: BarChart3,
    image: "/images/services/data-analytics.webp",
    overview: [
      "We help you make sense of your data — building the pipelines, models and dashboards that turn scattered sources into reliable, decision-ready insight.",
      "From KPI definition and reporting to self-service analytics, we focus on numbers your teams can trust and act on, not just charts that look good.",
    ],
    features: [
      "Data pipelines and transformation",
      "Metrics, KPIs and reporting models",
      "Interactive dashboards and visualization",
      "Self-service analytics enablement",
      "Data quality and validation",
      "Insight your teams can act on",
    ],
  },
  {
    slug: "big-data",
    name: "Big Data",
    short: "Data platforms built for scale.",
    tagline: "Engineer platforms that handle data at massive scale.",
    hoverBlurb:
      "Big data engineering for high-volume, high-velocity workloads: distributed pipelines, data lakes and streaming architectures that stay performant as your data explodes.",
    icon: Layers,
    image: "/images/services/big-data.webp",
    overview: [
      "When data outgrows traditional systems, we engineer platforms that scale — distributed processing, data lakes and streaming pipelines that handle high volume and velocity without buckling.",
      "We design architectures for batch and real-time workloads alike, so analytics, reporting and AI all draw from a foundation that stays fast and reliable at scale.",
    ],
    features: [
      "Distributed data processing",
      "Data lake and warehouse architecture",
      "Batch and real-time streaming pipelines",
      "Scalable, fault-tolerant design",
      "Integration with analytics and AI",
      "Cost and performance optimization",
    ],
  },
  {
    slug: "digital-app-development",
    name: "Digital App Development",
    short: "Web and mobile apps, end to end.",
    tagline: "Digital products across web and mobile, built to delight.",
    hoverBlurb:
      "User-facing digital products — responsive web and native-quality mobile apps — designed and engineered end to end, from UX to a dependable backend.",
    icon: Smartphone,
    image: "/images/services/digital-app-development.webp",
    overview: [
      "We build the digital products your customers actually use — responsive web apps and native-quality mobile experiences, designed and engineered end to end.",
      "From UX and interface design to the APIs and backend behind them, we deliver apps that are fast, accessible and reliable, and we assure their quality before they reach users.",
    ],
    features: [
      "Responsive web application development",
      "iOS and Android mobile apps",
      "UX and interface design",
      "API and backend integration",
      "Accessibility and performance",
      "Quality-assured releases",
    ],
  },
  {
    slug: "intelligent-rpa",
    name: "Intelligent RPA",
    short: "Automate the repetitive work.",
    tagline: "Robotic process automation, made intelligent with AI.",
    hoverBlurb:
      "Automate rule-based, repetitive work with RPA — and make it intelligent with AI for document understanding and decisions — so your teams focus on higher-value work.",
    icon: Bot,
    image: "/images/services/intelligent-rpa.webp",
    overview: [
      "We automate the repetitive, rule-based work that drains your teams — data entry, reconciliation, reporting and hand-offs between systems — with robotic process automation.",
      "By combining RPA with AI for document understanding and decisioning, we move beyond simple bots to intelligent automation that handles exceptions and adapts, with the reliability our QA roots demand.",
    ],
    features: [
      "Process discovery and automation design",
      "Bot development and orchestration",
      "AI-powered document understanding",
      "Intelligent, exception-aware workflows",
      "System and application integration",
      "Monitoring, control and governance",
    ],
  },
  {
    slug: "management-services",
    name: "Management Services",
    short: "Managed IT, so you can focus.",
    tagline: "Outsourced IT operations and support you can rely on.",
    hoverBlurb:
      "Managed services that take IT operations off your plate: monitoring, support, maintenance and ongoing improvement, with a dedicated team accountable for keeping things running.",
    icon: Headset,
    image: "/images/services/management-services.webp",
    overview: [
      "We take day-to-day IT operations off your plate — application support, monitoring, maintenance and continuous improvement — so your internal teams can focus on the business.",
      "With a dedicated team, clear SLAs and proactive monitoring, we keep your systems healthy, respond quickly when issues arise, and steadily improve reliability over time.",
    ],
    features: [
      "Application support and maintenance",
      "Proactive monitoring and alerting",
      "Incident response and resolution",
      "SLA-backed service delivery",
      "Continuous improvement and optimization",
      "A dedicated, accountable team",
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
