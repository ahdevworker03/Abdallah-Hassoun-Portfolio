import Navbar from "./components/layout/Navbar"
import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import Experience from "./components/sections/Experience"
import Projects from "./components/sections/Projects"
import Skills from "./components/sections/Skills"
import Education from "./components/sections/Education"
import Contact from "./components/sections/Contact"
import Footer from "./components/layout/Footer"

export default function App() {
  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <div className="inner story">
          <About />
          <Experience />
        </div>
        <div className="light">
          <div className="inner">
            <Skills />
            <Education />
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  )
}
