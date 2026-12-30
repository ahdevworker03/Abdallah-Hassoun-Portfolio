import { skillCategories } from "../../data/skills"
export default function Skills() {
  return (
    <section className="split" id="skills">
      <h2>Skills</h2>
      <dl>
        {skillCategories.map(({ name, items }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
