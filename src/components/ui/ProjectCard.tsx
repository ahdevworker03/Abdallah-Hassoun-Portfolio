import type { Project } from "../../data/projects"
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="project-cover">
        <img src={project.cover} alt="" width="560" height="276" />
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <details>
          <summary>
            Project details<span className="sr"> for {project.title}</span>
          </summary>
          <p>{project.description}</p>
          <p>Additional technologies include {project.additionalTech.join(", ")}.</p>
          <div className="flex flex-wrap gap-x-4">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit {project.title}
              </a>
            )}
            <span className="inline-flex min-h-11 items-center text-[.9rem] text-[var(--muted)]">
              Source code is private
            </span>
          </div>
        </details>
      </div>
    </article>
  )
}
