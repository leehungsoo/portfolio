import { useRef, useState } from 'react'
import { projects } from '../data.js'
import Media from './Media.jsx'
import Planet from './Planet.jsx'

const planetStyle = ([light]) => ({ '--light': light })

export default function Roster() {
  const [index, setIndex] = useState(0)
  const tabs = useRef([])
  const project = projects[index]

  // 방향키로 행성 이동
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
    <section id="projects" className="section">
      <h2>탐사한 프로젝트</h2>

      <div className="orbit" role="tablist" aria-label="프로젝트 목록" onKeyDown={onKeyDown}>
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
            onClick={() => setIndex(i)}
          >
            <span className="planet-wrap" style={planetStyle(item.planet)}><Planet kind={item.planetKind} colors={item.planet} /></span>
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <article key={project.id} className="detail" id="project-panel" role="tabpanel" aria-labelledby={`tab-${project.id}`}>
        <span className="planet-wrap planet-large" style={planetStyle(project.planet)} aria-hidden="true"><Planet kind={project.planetKind} colors={project.planet} /></span>
        <div>
          <h3>{project.title}</h3>
          <p className="meta"><span>{project.period}</span><span>{project.team}</span></p>
          <p>{project.summary}</p>
          <h4>담당한 일</h4>
          <ul className="duties">
            {project.duties.map((text) => <li key={text}>{text}</li>)}
          </ul>
          <ul className="stack" aria-label="사용 기술">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="actions" aria-label="GitHub 저장소">
            {project.links.map((link) => (
              <a key={link.url} className="btn" href={link.url} target="_blank" rel="noreferrer">{link.label}</a>
            ))}
          </div>
        </div>
        {project.media && <Media groups={project.media} />}
      </article>
    </section>
  )
}
