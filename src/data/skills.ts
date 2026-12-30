export type SkillIconKey =
  | "workflow"
  | "code"
  | "integration"
  | "database"
  | "quality"
  | "deployment"
  | "ai"
  | "languages"

export interface SkillCategory {
  name: string
  icon: SkillIconKey
  description: string
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Requirements & problem-solving",
    icon: "workflow",
    description: "Requirements gathering, workflow analysis, project scoping, solution planning",
  },
  {
    name: "Software development",
    icon: "code",
    description:
      "JavaScript, TypeScript, React, Node.js, Express, Vite, Tailwind CSS, responsive and RTL interfaces",
  },
  {
    name: "Automation & integrations",
    icon: "integration",
    description:
      "Workflow automation, scheduled tasks, REST APIs, webhooks, OpenAPI, WhatsApp Cloud API",
  },
  {
    name: "Data & application architecture",
    icon: "database",
    description:
      "PostgreSQL, SQL, Prisma, relational databases, authentication, authorization, multi-tenancy, transactional workflows",
  },
  {
    name: "Testing & quality",
    icon: "quality",
    description: "Vitest, Supertest, React Testing Library, Playwright, API and end-to-end testing",
  },
  {
    name: "Deployment & infrastructure",
    icon: "deployment",
    description: "Git, GitHub, GitHub Actions, Docker, Linux VPS, Cloudflare, Vercel, Postman",
  },
  {
    name: "AI-assisted development",
    icon: "ai",
    description:
      "Coding agents, implementation, debugging, code review, documentation and manual and automated verification",
  },
  {
    name: "Languages",
    icon: "languages",
    description: "Arabic — Native · English — Good working proficiency",
  },
]
