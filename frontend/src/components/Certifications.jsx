import { FiAward, FiExternalLink } from 'react-icons/fi'
import Section from './ui/Section'
import { certifications } from '../data/portfolio'
import './Certifications.css'

function Certifications() {
  return (
<<<<<<< HEAD
    <Section id="certifications" index={7} eyebrow="certifications" title="Certifications">
=======
    <Section id="certifications" index={6} eyebrow="certifications" title="Certifications">
>>>>>>> origin/main
      <div className="certs">
        {certifications.map((cert) => (
          <article key={cert.name} className="card certs__card reveal">
            <span className="certs__icon" aria-hidden="true">
              <FiAward />
            </span>
            <h3>{cert.name}</h3>
            <p className="certs__issuer">{cert.issuer}</p>
            {cert.date && <p className="certs__date">{cert.date}</p>}
            {cert.url && (
              <a href={cert.url} target="_blank" rel="noopener noreferrer" className="certs__link">
                View certificate <FiExternalLink aria-hidden="true" />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Certifications
