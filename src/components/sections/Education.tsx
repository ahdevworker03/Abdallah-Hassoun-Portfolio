import { education } from "../../data/education"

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
      </div>
    </section>
  )
}
