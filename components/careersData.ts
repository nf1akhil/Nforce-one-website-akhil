/* ──────────────────────────────────────────────────────────────────────────
   Careers data — the current openings and their descriptions.

   Shared between the careers landing (components/CareersView.tsx) and each job
   page (app/careers/[slug]/page.tsx). The per-role descriptions below are
   placeholder scaffolds written in the site voice — swap them for real,
   recruiter-approved copy before launch.
   ────────────────────────────────────────────────────────────────────────── */

export type Category =
  | "Quality Engineering"
  | "AI & Agentic"
  | "Digital Engineering"
  | "Early career";

export type Role = {
  slug: string;
  title: string;
  category: Category;
  type: string;
  /** One-line summary shown at the top of the job page. */
  blurb: string;
  responsibilities: string[];
  requirements: string[];
};

export const ROLES: Role[] = [
  {
    slug: "qa-manager",
    title: "QA Manager",
    category: "Quality Engineering",
    type: "Full-time",
    blurb:
      "Lead a quality engineering team delivering test strategy and automation for enterprise telecom and payments platforms.",
    responsibilities: [
      "Own the test strategy across one or more enterprise programmes, from planning through release sign-off.",
      "Lead, mentor and grow a team of QA and automation engineers across US and India time zones.",
      "Define quality gates, coverage targets and reporting that stakeholders actually trust.",
      "Partner with delivery and engineering leads to keep quality ahead of the release schedule.",
      "Drive adoption of automation and shift-left practices across the team.",
    ],
    requirements: [
      "8+ years in quality engineering, with 2+ years leading a QA team.",
      "Hands-on automation background (UI, API or both) before moving into leadership.",
      "Experience owning quality for large, integration-heavy enterprise systems.",
      "Strong communication with both engineering teams and client stakeholders.",
      "Comfortable working across distributed US + India teams.",
    ],
  },
  {
    slug: "senior-qa-automation-engineer",
    title: "Senior QA Automation Engineer",
    category: "Quality Engineering",
    type: "Full-time",
    blurb:
      "Design and build automation frameworks that keep mission-critical releases shipping with confidence.",
    responsibilities: [
      "Build and maintain UI and API automation frameworks from the ground up.",
      "Fold automated checks into CI so regressions are caught before they ship.",
      "Review test coverage and close the gaps that matter most.",
      "Pair with developers to make the product testable by design.",
      "Investigate failures end to end and drive them to root cause.",
    ],
    requirements: [
      "5+ years in test automation across web and/or services.",
      "Strong with a modern automation stack (Selenium, Playwright, Cypress, REST-assured or similar).",
      "Solid programming fundamentals in Java, JavaScript/TypeScript or Python.",
      "Experience wiring automation into CI/CD pipelines.",
      "A real bar for quality and the judgment to know what to automate.",
    ],
  },
  {
    slug: "sdet",
    title: "Software Development Engineer in Test (SDET)",
    category: "Quality Engineering",
    type: "Full-time",
    blurb:
      "Sit between development and QA to write production-grade test code and build the tooling that makes quality scale.",
    responsibilities: [
      "Write automated tests as first-class code alongside the features they cover.",
      "Build test tooling, harnesses and data setups the whole team relies on.",
      "Own quality for your services from unit through integration.",
      "Improve pipeline speed and reliability so feedback stays fast.",
      "Help shape testable architecture in design reviews.",
    ],
    requirements: [
      "4+ years writing automated tests in a strong programming language.",
      "Comfortable in the application codebase, not just the test layer.",
      "Experience with CI/CD, containers and version-control workflows.",
      "Understanding of test design across unit, integration and end-to-end.",
      "Bias toward building tools over repeating manual work.",
    ],
  },
  {
    slug: "senior-automation-tester",
    title: "Senior Automation Tester",
    category: "Quality Engineering",
    type: "Full-time",
    blurb:
      "Own automation coverage for complex enterprise workflows and keep regression fast and trustworthy.",
    responsibilities: [
      "Automate end-to-end business workflows across integrated systems.",
      "Maintain and extend regression suites as the product evolves.",
      "Triage and report defects with the detail engineers need to fix fast.",
      "Keep automation stable, readable and worth trusting.",
      "Mentor junior testers on automation practice.",
    ],
    requirements: [
      "5+ years in test automation.",
      "Strong scripting skills and hands-on framework experience.",
      "Experience testing integration-heavy enterprise applications.",
      "A sharp eye for flaky tests and how to remove them.",
      "Clear written communication for defects and reports.",
    ],
  },
  {
    slug: "mobile-application-qa-engineer",
    title: "Mobile Application QA Engineer",
    category: "Quality Engineering",
    type: "Full-time",
    blurb:
      "Make sure mobile apps hold up across devices, networks and the edge cases real users hit.",
    responsibilities: [
      "Test mobile applications across iOS and Android device and OS matrices.",
      "Build and maintain mobile automation where it pays off.",
      "Validate performance, offline behaviour and real-network conditions.",
      "Partner with mobile developers on reproducible, well-scoped defects.",
      "Own release readiness for mobile builds.",
    ],
    requirements: [
      "4+ years in mobile QA across iOS and Android.",
      "Experience with mobile automation (Appium, Espresso, XCUITest or similar).",
      "Understanding of mobile performance and network constraints.",
      "Familiarity with app-store release and beta distribution flows.",
      "Hands-on with both real devices and emulators/simulators.",
    ],
  },
  {
    slug: "performance-tester",
    title: "Performance Tester",
    category: "Quality Engineering",
    type: "Full-time",
    blurb:
      "Find the limits before production does: model load, measure it, and make systems faster where it counts.",
    responsibilities: [
      "Design and run performance, load and stress tests for enterprise systems.",
      "Model realistic traffic and identify bottlenecks under load.",
      "Profile systems and work with engineering to tune them.",
      "Build performance baselines and guard them across releases.",
      "Report findings in terms both the business and engineering act on.",
    ],
    requirements: [
      "4+ years in performance and load testing.",
      "Hands-on with tools like JMeter, Gatling, k6 or LoadRunner.",
      "Understanding of application and database performance tuning.",
      "Ability to read profiling data and localise bottlenecks.",
      "Experience testing high-throughput, integration-heavy systems.",
    ],
  },
  {
    slug: "full-stack-ai-application-engineer",
    title: "Full Stack AI Application Engineer",
    category: "AI & Agentic",
    type: "Full-time",
    blurb:
      "Build AI-powered applications end to end, from model and agent plumbing to the product people actually use.",
    responsibilities: [
      "Build full-stack applications that put LLMs and agents into production.",
      "Design and wire tool-calling, retrieval and agent workflows.",
      "Own both the backend services and the user-facing interface.",
      "Take features from prototype to reliable, monitored production.",
      "Keep up with a fast-moving AI stack and bring the useful parts in.",
    ],
    requirements: [
      "4+ years building full-stack applications (React/Next.js + a backend).",
      "Hands-on experience with LLM APIs, RAG or agent frameworks.",
      "Strong fundamentals in TypeScript/JavaScript and at least one backend language.",
      "Comfortable with cloud deployment and production monitoring.",
      "Product sense for what AI should and shouldn't do.",
    ],
  },
  {
    slug: "pega-developer",
    title: "PEGA Developer",
    category: "Digital Engineering",
    type: "Full-time",
    blurb:
      "Design and build enterprise workflow and case-management solutions on the PEGA platform.",
    responsibilities: [
      "Build PEGA applications: case types, flows, UI and integrations.",
      "Translate business-process requirements into working PEGA solutions.",
      "Integrate PEGA with enterprise systems and services.",
      "Follow PEGA best practices for guardrails and maintainability.",
      "Support testing, deployment and production stability.",
    ],
    requirements: [
      "3+ years of hands-on PEGA development.",
      "PEGA certification (CSA/CSSA) preferred.",
      "Experience with PEGA integrations and case management.",
      "Understanding of enterprise workflow and BPM concepts.",
      "Solid communication with business and technical stakeholders.",
    ],
  },
  {
    slug: "associate-engineer-intern",
    title: "Associate Engineer Intern",
    category: "Early career",
    type: "Internship",
    blurb:
      "Start your engineering career on real production work, with mentorship across AI, QA and Digital Engineering.",
    responsibilities: [
      "Work on real project tasks alongside senior engineers.",
      "Learn across AI, Quality Engineering and Digital Engineering as you go.",
      "Write, test and review code with guidance.",
      "Take ownership of small features end to end.",
      "Bring questions, curiosity and a willingness to learn fast.",
    ],
    requirements: [
      "Pursuing or recently completed a degree in CS, engineering or similar.",
      "Programming fundamentals in at least one language.",
      "Genuine interest in software quality and AI.",
      "Strong communication and a collaborative attitude.",
      "Eagerness to learn, with no production experience required.",
    ],
  },
];

export function getRole(slug: string): Role | undefined {
  return ROLES.find((r) => r.slug === slug);
}
