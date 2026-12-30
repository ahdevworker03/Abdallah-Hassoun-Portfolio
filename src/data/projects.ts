export interface Project {
  title: string
  description: string
  tech: string[]
  additionalTech: string[]
  githubUrl: string
  liveUrl?: string
  cover: string
  summary: string
}
export const projects: Project[] = [
  {
    cover: "/markab.svg",
    summary:
      "Vehicle rental teams can track bookings, payments and maintenance alongside each vehicle’s rental history.",
    title: "Markab — مَركب",
    description:
      "Production-ready multi-tenant vehicle rental SaaS for rental lifecycle operations, payments, maintenance, expenses, tasks, dashboards, and reports. Built with organization-level tenant isolation, role-based access, and a contract-first OpenAPI architecture, with automated regression testing and deployment work.",
    tech: ["React", "TypeScript", "Express", "PostgreSQL"],
    additionalTech: ["Node.js", "Prisma", "OpenAPI", "Docker"],
    githubUrl: "https://github.com/ahdevworker03/markab",
    liveUrl: "https://markab-lb.com",
  },
  {
    cover: "/outreach.svg",
    summary:
      "A client can import contacts, run WhatsApp campaigns and manage replies in one place.",
    title: "WhatsApp Outreach Dashboard",
    description:
      "A deployed client dashboard for WhatsApp campaigns, contact management, conversations, and automated follow-ups using the official Meta WhatsApp Cloud API.",
    tech: ["React", "Node.js", "PostgreSQL", "Webhooks"],
    additionalTech: ["TypeScript", "Express", "Prisma", "Meta WhatsApp Cloud API", "Linux VPS"],
    githubUrl: "https://github.com/ahdevworker03/whatsapp-business-automation",
  },
  {
    cover: "/studio.svg",
    summary:
      "I built a studio to edit and preview social media carousels before exporting them for publication.",
    title: "Content OS — AI-Assisted Content Production & Rendering System",
    description:
      "An AI-assisted content production system with structured workflows, reusable renderer models and layouts, and a React/TypeScript Studio for reviewing and editing carousel output. Includes deterministic PNG, PDF, and ZIP exports through an automated Playwright capture pipeline with render-integrity checks.",
    tech: ["React", "TypeScript", "Vite", "Playwright"],
    additionalTech: ["JSON-based Content Workflows"],
    githubUrl: "https://github.com/ahdevworker03/Content-OS",
  },
]
