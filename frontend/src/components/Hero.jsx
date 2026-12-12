import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
<<<<<<< HEAD
import HeroPhoto from './HeroPhoto'
=======
import HeroCard from './HeroCard'
>>>>>>> origin/main
import { profile } from '../data/portfolio'
import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__intro">
          <p className="eyebrow reveal">Hi, I&apos;m</p>
          <h1 id="hero-heading" className="reveal">
            {profile.name}
          </h1>
          <p className="hero__headline reveal">{profile.headline}</p>
          <p className="hero__text text-muted reveal">{profile.intro}</p>

          <div className="hero__actions reveal">
            <a href="#projects" className="btn btn-primary">
              View My Projects <FiArrowRight aria-hidden="true" />
            </a>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="btn btn-outline"
            >
              <FiDownload aria-hidden="true" /> Download Resume
            </a>
            <a href="#contact" className="btn btn-text">
              <FiMail aria-hidden="true" /> Contact Me
            </a>
          </div>

          <ul className="hero__social reveal" aria-label="Social profiles">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ganesh K B on GitHub (opens in a new tab)"
                title="GitHub"
              >
                <FaGithub aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ganesh K B on LinkedIn (opens in a new tab)"
                title="LinkedIn"
              >
                <FaLinkedin aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

<<<<<<< HEAD
        <HeroPhoto />
=======
        <HeroCard />
>>>>>>> origin/main
      </div>
    </section>
  )
}

export default Hero
