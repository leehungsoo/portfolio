import { profile } from '../data.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="actions">
          <a className="btn btn-primary" href="#projects"><span>프로젝트 보기</span></a>
          <a className="btn" href="#contact"><span>연락하기</span></a>
        </div>
      </div>

      {/* 오리지널 SVG: 거점(목표 지점) 모형 */}
      <svg className="hero-art" viewBox="0 0 400 400" aria-hidden="true">
        <circle className="ring ring-outer" cx="200" cy="200" r="180" />
        <circle className="ring ring-mid" cx="200" cy="200" r="140" />
        <path className="plate" d="M200 78 306 139v122l-106 61-106-61V139z" />
        <path className="core" d="M200 128 262 200 200 272 138 200z" />
        <path className="glyph" d="m181 175-27 25 27 25M219 175l27 25-27 25" />
      </svg>
    </section>
  )
}
