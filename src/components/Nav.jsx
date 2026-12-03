import { useEffect, useState } from 'react'
import { profile, sections } from '../data.js'

export default function Nav() {
  const [active, setActive] = useState(sections[0].id)

  // 화면 가운데를 지나는 섹션을 현재 메뉴로 표시
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="nav">
      <a className="nav-logo" href="#home">{profile.name}</a>
      <nav aria-label="주 메뉴">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </header>
  )
}
