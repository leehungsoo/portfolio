import { useRef, useState } from 'react'
import { projects, roles } from '../data.js'
import RoleIcon from './RoleIcon.jsx'

export default function Roster() {
  const [index, setIndex] = useState(0)
  const tabs = useRef([])
  const project = projects[index]
  const role = roles[project.role]

  // 방향키로 카드 이동
  function onKeyDown(event) {
    const last = projects.length - 1
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setIndex(next)
    tabs.current[next].focus()
  }

  return (
    <section id="projects" className="section roster">
      <h2>프로젝트 선택</h2>

      <article
        key={project.id}
        className="detail"
        id="project-panel"
        role="tabpanel"
        aria-labelledby={`tab-${project.id}`}
        style={{ '--role': role.color }}
      >
        <div>
          <p className="detail-role"><RoleIcon role={project.role} />{role.label}</p>
          <h3>{project.title}</h3>
          <p className="detail-summary">{project.summary}</p>
          <ul className="chips" aria-label="사용 기술">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="btn btn-primary" href={project.link} target="_blank" rel="noreferrer">
            <span>GitHub에서 보기</span>
          </a>
        </div>
        <dl className="stats">
          {Object.entries(project.stats).map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <span className="bar"><span style={{ width: `${value}%` }} /></span>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </article>

      <div className="cards" role="tablist" aria-label="프로젝트 목록" onKeyDown={onKeyDown}>
        {projects.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => { tabs.current[i] = el }}
            id={`tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls="project-panel"
            tabIndex={i === index ? 0 : -1}
            className="card"
            style={{ '--role': roles[item.role].color }}
            onClick={() => setIndex(i)}
          >
            <span className="card-face">
              <RoleIcon role={item.role} />
              <span className="card-code">{item.code}</span>
              <span className="card-title">{item.title}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
