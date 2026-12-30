const experience = {
  title: "Freelance Software Developer — WhatsApp Outreach Dashboard",
  date: "2026 · Paid Client Project",
  githubUrl: "https://github.com/ahdevworker03/whatsapp-business-automation",
  tech: [
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma",
    "Meta WhatsApp Cloud API",
    "Webhooks",
    "Linux VPS",
  ],
  highlights: [
    "Built and deployed a full-stack WhatsApp outreach dashboard that lets the client import contacts, create campaigns, send messages, manage conversations, and automate follow-ups through the official Meta WhatsApp Cloud API.",
    "Implemented CSV/Excel lead import, inbound webhooks, CRM-style conversations, scheduled follow-up automation, and stop-on-human-reply behavior backed by PostgreSQL.",
    "Worked directly with the client to gather requirements, define the project scope and contract, iterate from feedback, validate messaging with real phone numbers, and deploy the completed system to the client's VPS within an 8-day delivery cycle.",
  ],
}

export default function Experience() {
  return (
    <section id="experience" className="split">
      <h2>Experience</h2>
      <div className="prose">
        <div className="meta">{experience.date}</div>
        <h3>{experience.title}</h3>
        {experience.highlights.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p>{experience.tech.join(", ")}</p>
        <div className="flex flex-wrap gap-x-4">
          <a className="story-link" href="#projects">
            View selected projects
          </a>
          <a
            className="story-link"
            href={experience.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
