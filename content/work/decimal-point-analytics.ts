import type { ExperienceCaseStudy } from "./types"

export const decimalPointAnalytics: ExperienceCaseStudy = {
  kind: "experience",
  slug: "decimal-point-analytics",
  title: "Building financial software at Decimal Point Analytics",
  summary: "I led delivery of collateral-management and ESG portals, built financial data interfaces and implemented review controls for analyst workflows. Three years and about 20 projects across frontend development, Python services and production support.",
  role: "Software Development Engineer → Senior Software Engineer · Mumbai",
  stack: ["React", "Vue.js", "Next.js", "FastAPI", "Django", "MySQL"],
  period: "Jul 2022 – Jul 2025",
  links: [],
  introduction: "I joined Decimal Point Analytics as a Software Development Engineer and was promoted to Senior Software Engineer in April 2024, 21 months later. My work grew from building product features to leading delivery with two engineers reporting to me, gathering requirements from analysts and helping new teammates become productive.",
  projects: [
    {
      title: "Collateral Management System",
      stack: "Vue.js · FastAPI · ApexCharts",
      paragraphs: [
        "I led development of the Collateral Management System, working across the Vue.js frontend and the FastAPI backend, with ApexCharts for the product’s charts. I gathered requirements from analysts and led two engineers through implementation.",
        "My responsibilities included hands-on development and delivery coordination: clarifying what analysts needed, dividing work across the team and onboarding engineers joining the project.",
      ],
    },
    {
      title: "ESG questionnaire portal",
      stack: "Next.js · FastAPI",
      paragraphs: [
        "Investment funds and portfolio companies needed to collect and review ESG information. I built a questionnaire portal with drag-and-drop creation and distinct workflows for admins, editors, validators and data managers.",
        "I designed the questionnaire schema so business users could change questions without a code deployment. The application separated questionnaire content from the code used to render and process it, allowing the business to maintain questions directly.",
      ],
    },
    {
      title: "Real-time financial index platform",
      stack: "React · Recharts · FastAPI",
      paragraphs: [
        "I developed a platform for tracking about 20 financial indices simultaneously, used by a team of 28 analysts. A React interface with Recharts connected to FastAPI services, replacing static analyst reports with interactive time-series views for inspecting index movements.",
      ],
    },
    {
      title: "Maker-checker quality control",
      stack: "Django · DataTables",
      paragraphs: [
        "This workflow separated the analyst entering data from the reviewer approving it. I implemented the quality-control system with Django and DataTables, blocking unreviewed records from publication until a reviewer approved them.",
      ],
    },
  ],
  additionalWork: [
    { title: "Fund data collection", detail: "Built a React interface for structured entry and validation of fund, transaction, party and share-class data." },
    { title: "Startup–investor matchmaking", detail: "Built a React and MySQL platform connecting ophthalmic startups with investors." },
    { title: "News aggregation", detail: "Built a Django portal with admin-rated articles, comments and Django signals." },
  ],
  teamwork: [
    "Alongside feature delivery, I refactored legacy modules, improved database queries and helped diagnose production issues. I also worked with the team on CI/CD pipelines.",
    "As a senior engineer, I mentored junior developers in Vue.js and Flask through training and code reviews. On the CMS and ESG work, I combined implementation with analyst requirements, coordination across engineers and onboarding new joiners.",
  ],
}
