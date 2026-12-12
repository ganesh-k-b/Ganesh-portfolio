import { FiBookOpen } from 'react-icons/fi'
import Section from './ui/Section'
import { education } from '../data/portfolio'
import './Education.css'

function Education() {
  return (
<<<<<<< HEAD
    <Section id="education" index={6} eyebrow="education" title="Education">
=======
    <Section id="education" index={5} eyebrow="education" title="Education">
>>>>>>> origin/main
      <div className="education">
        {education.map((item) => (
          <article key={item.title} className="card education__card reveal">
            <span className="education__icon" aria-hidden="true">
              <FiBookOpen />
            </span>
            <div className="education__body">
              <h3>{item.title}</h3>
              <p className="education__institution">{item.institution}</p>
              <p className="education__meta">{item.period}</p>
              <p>{item.result}</p>
              {item.note && <p className="text-muted">{item.note}</p>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Education
