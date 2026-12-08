import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/portfolio'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p>
            &copy; {year} {profile.name}
          </p>
          <p className="footer__built text-muted">Built with React, Django REST Framework and MySQL.</p>
        </div>

        <ul className="footer__social" aria-label="Social profiles">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
            >
              <FaGithub aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
            >
              <FaLinkedin aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
