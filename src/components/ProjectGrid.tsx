import { projects } from '../data/portfolio'
import { ProjectCard } from './ProjectCard'

export function ProjectGrid() {
  return (
    <section id="projects" className="project-grid" aria-label="Selected work">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </section>
  )
}
