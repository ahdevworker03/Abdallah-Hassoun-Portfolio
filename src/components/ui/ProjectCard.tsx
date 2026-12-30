import { useState } from "react"
import type { Project } from "../../data/projects"

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  const panelId = `detail-${project.id}`

  return (
    <article className="project">
      <div className={`project-cover ${project.coverVariant} brand-cover`} aria-hidden="true">
        {project.coverVariant === "markab" ? (
          <>
            <div className="road" />
            <div className="signature">
              <svg viewBox="248 130 758 592" overflow="hidden">
                <image href={project.cover} width="1254" height="1254" />
              </svg>
              <svg viewBox="330 749 594 355" overflow="hidden">
                <image href={project.cover} width="1254" height="1254" />
              </svg>
            </div>
          </>
        ) : (
          <img
            className="art"
            src={project.cover}
            alt=""
            width={project.coverWidth}
            height={project.coverHeight}
          />
        )}
      </div>
      <div className="project-body">
        <div className="project-type">{project.type}</div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="disclosure">
          <button
            className="disclosure-toggle"
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((prev) => !prev)}
          >
            Project details<span className="sr"> for {project.title}</span>
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <div className="disclosure-panel" id={panelId} data-open={open} inert={!open}>
            <div className="disclosure-inner">
              <p>{project.description}</p>
              <div className="project-actions">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    {project.liveLabel ?? `Visit ${project.title}`}
                  </a>
                )}
                <span className="private-note">Source code is private</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
