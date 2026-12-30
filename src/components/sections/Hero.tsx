export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="inner">
        <img className="emblem" src="/emblem.svg" width="280" height="150" alt="" />
        <p className="role">Software Developer</p>
        <h1>Abdallah Hassoun</h1>
        <div className="hero-information">
          <p className="lead">
            I turn business workflows into maintainable software products, from full-stack
            applications and automation systems to testing and deployment.
          </p>
          <div>
            <div className="actions">
              <a className="button dark-primary" href="#projects">
                View my projects
              </a>
              <a className="button dark-secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <a
              className="cv-link"
              href="/CV File/Abdallah-Hassoun.pdf"
              download="Abdallah-Hassoun-CV"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4" />
              </svg>
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
