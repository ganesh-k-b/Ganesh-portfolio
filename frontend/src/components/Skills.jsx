import Section from './ui/Section'
import TechIcon from './ui/TechIcon'
import { skillGroups } from '../data/portfolio'
import './Skills.css'

function Skills() {
  return (
    <Section
      id="skills"
      index={2}
      eyebrow="skills"
      title="Technical skills"
      intro="Technologies I have worked with through internships, projects and coursework, grouped by area."
    >
      <div className="skills">
        {skillGroups.map((group) => (
          <article key={group.title} className="card skills__group reveal">
            <h3>{group.title}</h3>
            <ul className="tag-list">
              {group.items.map((item) => (
                <li key={item} className="tag">
                  <TechIcon name={item} />
                  {item}
                </li>
              ))}
            </ul>
            {group.learning && (
              <p className="skills__note text-muted">
<<<<<<< HEAD
                Currently learning. Not yet used in my projects.
=======
                Learning now, and used in this portfolio project.
>>>>>>> origin/main
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Skills
