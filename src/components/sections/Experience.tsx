const experience = {
  date: "2026 · Paid client project",
  role: "Freelance Software Developer",
  project: "WhatsApp Outreach Dashboard",
  highlights: [
    "Worked directly with a client to understand their customer outreach requirements and develop a custom system suited to their workflow.",
    "Managed the development process from requirements and scope definition through implementation, client feedback, testing and deployment.",
    "Delivered a working dashboard for managing contacts, messaging campaigns, customer conversations and automated follow-ups within an eight-day delivery cycle.",
  ],
}

export default function Experience() {
  return (
    <section id="experience" className="split">
      <h2>Professional experience</h2>
      <div className="prose">
        <div className="meta">{experience.date}</div>
        <h3>{experience.role}</h3>
        <p>
          <strong>{experience.project}</strong>
        </p>
        {experience.highlights.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <a className="story-link" href="#projects">
          View projects ↗
        </a>
      </div>
    </section>
  )
}
