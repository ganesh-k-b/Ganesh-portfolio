import { useState } from 'react'
<<<<<<< HEAD
import { FiArrowRight } from 'react-icons/fi'
=======
import { FiExternalLink } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
>>>>>>> origin/main
import Section from './ui/Section'
import TechIcon from './ui/TechIcon'
import { projects } from '../data/portfolio'
import './Projects.css'

const COLLAPSED_MODULE_COUNT = 5

function ProjectCard({ project }) {
  const [showAllModules, setShowAllModules] = useState(false)

  const modules = project.modules ?? []
  const visibleModules = showAllModules ? modules : modules.slice(0, COLLAPSED_MODULE_COUNT)
  const hiddenCount = modules.length - COLLAPSED_MODULE_COUNT
<<<<<<< HEAD
=======
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)
>>>>>>> origin/main

  return (
    <article className="card card--interactive project reveal">
      <header className="project__header">
        <p className="project__kind">{project.kind}</p>
        <h3>{project.title}</h3>
<<<<<<< HEAD
        {project.subtitle && <p className="project__subtitle">{project.subtitle}</p>}
=======
        <p className="project__subtitle">{project.subtitle}</p>
>>>>>>> origin/main
      </header>

      <p className="project__description text-muted">{project.description}</p>

      <ul className="tag-list" aria-label="Technology stack">
        {project.tech.map((tech) => (
          <li key={tech} className="tag">
            <TechIcon name={tech} />
            {tech}
          </li>
        ))}
      </ul>

      {modules.length > 0 && (
        <div className="project__block">
          <h4>{project.modulesTitle}</h4>
          <ul className="tag-list">
            {visibleModules.map((module) => (
              <li key={module} className="tag tag--plain">
                {module}
              </li>
            ))}
          </ul>
          {hiddenCount > 0 && (
            <button
              type="button"
              className="project__toggle"
              onClick={() => setShowAllModules((open) => !open)}
              aria-expanded={showAllModules}
            >
              {showAllModules ? 'Show fewer modules' : `Show all ${modules.length} modules`}
            </button>
          )}
        </div>
      )}

      <div className="project__block">
<<<<<<< HEAD
        <h4>My contribution</h4>
        <ul className="project__features">
          {project.contribution.map((feature) => (
=======
        <h4>{project.featuresTitle}</h4>
        <ul className="project__features">
          {project.features.map((feature) => (
>>>>>>> origin/main
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

<<<<<<< HEAD
      <footer className="project__links">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          View Project <FiArrowRight aria-hidden="true" />
          <span className="visually-hidden">
            : {project.title} on GitHub (opens in a new tab)
          </span>
        </a>
      </footer>
=======
      {hasLinks && (
        <footer className="project__links">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <FaGithub aria-hidden="true" /> GitHub
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FiExternalLink aria-hidden="true" /> Live demo
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          )}
        </footer>
      )}
>>>>>>> origin/main
    </article>
  )
}

function Projects() {
  return (
    <Section
      id="projects"
<<<<<<< HEAD
      index={5}
=======
      index={4}
>>>>>>> origin/main
      eyebrow="projects"
      title="Projects"
      intro="Projects from my internships and personal work. Where a project was built by a team, I describe my own contribution separately."
    >
      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  )
}

export default Projects
