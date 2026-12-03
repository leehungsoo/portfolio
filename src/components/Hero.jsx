import { profile } from '../data.js'
import BlackHole from './BlackHole.jsx'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <BlackHole />
      <div className="hero-copy">
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role} {profile.koreanName}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="actions">
          <a className="btn btn-primary" href="#projects">프로젝트 보기</a>
          <a className="btn" href="#contact">연락하기</a>
        </div>
      </div>
    </section>
  )
}
