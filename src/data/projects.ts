export type ProjectCoverVariant = "markab" | "outreach" | "content"

export interface Project {
  id: string
  coverVariant: ProjectCoverVariant
  type: string
  title: string
  summary: string
  description: string
  tech: string[]
  liveUrl?: string
  liveLabel?: string
  cover: string
  coverWidth?: number
  coverHeight?: number
}

export const projects: Project[] = [
  {
    id: "markab",
    coverVariant: "markab",
    type: "Business management software",
    cover: "/images/markab-logo.png",
    title: "Markab — مَركب",
    summary:
      "A vehicle rental management platform designed to help rental businesses organize their daily operations, manage their fleets and maintain visibility over rentals, payments and maintenance.",
    description:
      "Markab brings vehicle records, customers, bookings, payments, expenses and operational tasks into one system. Rental teams can manage the complete rental lifecycle and access the information they need to coordinate their work and make informed decisions.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "OpenAPI",
      "Docker",
    ],
    liveUrl: "https://markab-lb.com",
    liveLabel: "Visit Markab ↗",
  },
  {
    id: "outreach",
    coverVariant: "outreach",
    type: "Business automation · Client project",
    cover: "/images/outreach-cover.png",
    coverWidth: 1808,
    coverHeight: 870,
    title: "WhatsApp Outreach Dashboard",
    summary:
      "A custom solution developed to help a business organize customer outreach, manage conversations and automate repetitive follow-ups through WhatsApp.",
    description:
      "The dashboard centralizes contact imports, messaging campaigns and incoming replies. Scheduled follow-ups reduce the need for manual intervention, while automated follow-ups stop when a customer replies, allowing human conversations to take priority.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "WhatsApp Cloud API",
      "Webhooks",
    ],
  },
  {
    id: "content",
    coverVariant: "content",
    type: "Content production · Personal project",
    cover: "/images/content-os-cover.png",
    coverWidth: 1808,
    coverHeight: 870,
    title: "Content OS",
    summary:
      "An AI-assisted content production system designed to organize the process of creating, reviewing and publishing digital content.",
    description:
      "Content OS connects content planning, writing, design and export through structured workflows. Its visual Studio allows me to edit and preview social media carousels, maintain consistent presentation and export publication-ready assets.",
    tech: ["React", "TypeScript", "Vite", "Playwright", "JSON", "AI-assisted workflows"],
  },
]
