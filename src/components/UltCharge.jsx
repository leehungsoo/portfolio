import { useEffect, useState } from 'react'

// 스크롤 진행률을 궁극기 게이지로 표시. 100%가 되면 연락 섹션 바로가기.
export default function UltCharge() {
  const [charge, setCharge] = useState(0)

  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? window.scrollY / max : 1
      // 모바일 주소창 때문에 생기는 1~2% 오차는 완충으로 처리
      setCharge(ratio > 0.98 ? 100 : Math.max(0, Math.floor(ratio * 100)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const ready = charge === 100

  return (
    <a
      href="#contact"
      className={ready ? 'ult ult-ready' : charge < 5 ? 'ult ult-idle' : 'ult'}
      style={{ '--charge': charge }}
      aria-label={`스크롤 ${charge}%, 연락처로 이동`}
    >
      <span>{ready ? 'Q' : `${charge}%`}</span>
    </a>
  )
}
