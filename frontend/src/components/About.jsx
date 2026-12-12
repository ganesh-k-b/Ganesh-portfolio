import Section from './ui/Section'
import { about } from '../data/portfolio'
import './About.css'

function About() {
  return (
    <Section id="about" index={1} eyebrow="about" title="About me">
      <div className="about">
        <div className="about__text reveal">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className="about__objective">
            <h3>Career objective</h3>
            <p className="text-muted">{about.objective}</p>
          </div>
        </div>

        <aside className="card about__facts reveal" aria-label="Quick facts">
          <h3>Quick facts</h3>
          <dl>
            {about.facts.map((fact) => (
              <div key={fact.label} className="about__fact">
                <dt className="eyebrow">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  )
}

export default About
