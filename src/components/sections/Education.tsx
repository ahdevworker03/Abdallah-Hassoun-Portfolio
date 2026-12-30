import { education, trainingItems } from "../../data/education"
export default function Education() {
  return (
    <section id="education" className="split">
      <h2>Education</h2>
      <div>
        <div className="meta">Expected {education.expectedGraduation}</div>
        <h3>{education.degree}</h3>
        <p>
          {education.institution} · {education.location}
        </p>
        <h4>Additional training</h4>
        <ul className="courses">
          {trainingItems.map((item) => (
            <li key={item.title}>
              <div>
                <a href={item.courseUrl} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
                <span className="block">
                  {item.provider} · {item.instructor}
                </span>
              </div>
              {item.certificateUrl ? (
                <a
                  className="cert"
                  href={item.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"View certificate for " + item.title}
                >
                  View certificate
                </a>
              ) : (
                <span>{item.status}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
