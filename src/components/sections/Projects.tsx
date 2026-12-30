import { projects } from "../../data/projects"
import ProjectCard from "../ui/ProjectCard"

export default function Projects() {
  return (
    <section className="light" id="projects">
      <div className="inner">
        <h2>Projects</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  )
}
