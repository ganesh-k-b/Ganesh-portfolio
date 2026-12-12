import { FaAws } from 'react-icons/fa'
import { FiBookOpen } from 'react-icons/fi'
import Section from './ui/Section'
import { cloud } from '../data/portfolio'
import './Cloud.css'

function Cloud() {
  return (
    <Section
      id="cloud"
      index={3}
      eyebrow="cloud"
      title="Cloud computing"
      intro={cloud.intro}
    >
      <div className="cloud__group reveal">
        <h3 className="cloud__heading">
          <span className="cloud__badge cloud__badge--practical">Hands-on</span>
          Practical experience
        </h3>
        <p className="text-muted cloud__lead">
          Services I have used in my projects or practical learning.
        </p>
        <ul className="cloud__grid">
          {cloud.practical.map((service) => (
            <li key={service.name} className="card cloud__card">
              <FaAws className="cloud__icon" aria-hidden="true" focusable="false" />
              <h4>{service.name}</h4>
              <p className="text-muted">{service.description}</p>
              {service.usedIn && <p className="cloud__used">Used in: {service.usedIn}</p>}
            </li>
          ))}
        </ul>
      </div>

      <div className="cloud__group reveal">
        <h3 className="cloud__heading">
          <span className="cloud__badge cloud__badge--theory">Concepts</span>
          Theoretical knowledge
        </h3>
        <p className="text-muted cloud__lead">{cloud.theoreticalNote}</p>
        <ul className="cloud__grid">
          {cloud.theoretical.map((topic) => (
            <li key={topic.name} className="cloud__card cloud__card--theory">
              <FiBookOpen className="cloud__icon cloud__icon--theory" aria-hidden="true" />
              <h4>{topic.name}</h4>
              <p className="text-muted">{topic.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export default Cloud
