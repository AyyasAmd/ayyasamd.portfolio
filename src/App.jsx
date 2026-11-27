import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Timeline from './components/Timeline.jsx'
import Achievements from './components/Achievements.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { site, projects, skills, timeline, achievements } from './lib/content.js'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav site={site} />
      <main id="main">
        <Hero site={site} />
        <About site={site} />
        <Skills groups={skills} />
        <Projects projects={projects} />
        <Timeline items={timeline} />
        <Achievements items={achievements} />
        <Contact site={site} />
      </main>
      <Footer site={site} />
    </>
  )
}
