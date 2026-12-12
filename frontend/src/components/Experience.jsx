import Section from './ui/Section'
import TechIcon from './ui/TechIcon'
import { experience } from '../data/portfolio'
import './Experience.css'

function Experience() {
  return (
    <Section
      id="experience"
<<<<<<< HEAD
      index={4}
=======
      index={3}
>>>>>>> origin/main
      eyebrow="experience"
      title="Internship experience"
      intro="Hands-on experience from internships, newest first."
    >
      <ol className="timeline">
        {experience.map((item) => {
          const meta = [item.dates, item.duration].filter(Boolean).join(' · ')

          return (
            <li key={`${item.organisation}-${item.role}`} className="timeline__item reveal">
              <span className="timeline__marker" aria-hidden="true" />
              <article className="card timeline__card">
                <header className="timeline__header">
                  <h3>{item.role}</h3>
                  <p className="timeline__org">{item.organisation}</p>
                  {meta && <p className="timeline__meta">{meta}</p>}
                </header>

                {item.note && <p className="timeline__note text-muted">{item.note}</p>}

                <ul className="timeline__bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <ul className="tag-list" aria-label="Technologies used">
                  {item.tech.map((tech) => (
                    <li key={tech} className="tag">
                      <TechIcon name={tech} />
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

export default Experience
