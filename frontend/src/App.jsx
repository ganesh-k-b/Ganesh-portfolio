import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
<<<<<<< HEAD
import Cloud from './components/Cloud'
=======
>>>>>>> origin/main
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Toast from './components/ui/Toast'
import useTheme from './hooks/useTheme'
import useReveal from './hooks/useReveal'
import useActiveSection from './hooks/useActiveSection'
import useToast from './hooks/useToast'
import { navLinks } from './data/portfolio'

const SECTION_IDS = navLinks.map((link) => link.id)

function App() {
  const { theme, toggleTheme } = useTheme()
  const { toast, notify, dismiss } = useToast()
  const activeId = useActiveSection(SECTION_IDS)
  useReveal()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} activeId={activeId} />

      <main id="main">
        <Hero />
        <About />
        <Skills />
<<<<<<< HEAD
        <Cloud />
=======
>>>>>>> origin/main
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact onNotify={notify} />
      </main>

      <Footer />
      <Toast toast={toast} onDismiss={dismiss} />
    </>
  )
}

export default App
