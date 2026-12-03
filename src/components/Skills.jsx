import { skills } from '../data.js'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <h2>보유 스킬</h2>
      <ul className="abilities">
        {skills.map((skill) => (
          <li key={skill.name} className={skill.ultimate ? 'ability ability-ult' : 'ability'}>
            <span className="slot" aria-hidden="true"><span>{skill.key}</span></span>
            <div>
              <h3>{skill.name}</h3>
              <p>{skill.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
