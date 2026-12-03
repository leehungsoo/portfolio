import { useEffect, useRef } from 'react'

// 별, 블랙홀, 강착 원반을 캔버스에 직접 그립니다 (이미지 파일 없음).
export default function BlackHole() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const rand = Math.random
    const TAU = Math.PI * 2

    const stars = Array.from({ length: 420 }, () => [rand(), rand(), rand() * 1.4 + 0.3, rand() * 0.7 + 0.15])
    // 원반 입자: 안쪽일수록 밝고 빠름
    const disk = Array.from({ length: 1500 }, () => {
      const r = 1.25 + rand() ** 1.7 * 2
      return { r, a: rand() * TAU, len: 0.15 + rand() * 0.55, w: 0.006 + rand() * 0.02, alpha: 0.08 + rand() * 0.4 }
    })

    let w = 0
    let h = 0
    let frame = 0
    let visible = true

    const color = (r, alpha) =>
      r < 1.7 ? `rgba(255,244,222,${alpha})` : r < 2.5 ? `rgba(255,190,112,${alpha})` : `rgba(190,108,56,${alpha})`

    function draw(time) {
      const t = still.matches ? 0 : time / 1000
      const wide = w > 900
      const cx = w * (wide ? 0.7 : 0.5)
      const cy = h * (wide ? 0.5 : h < 700 ? 0.22 : 0.3)
      const R = Math.min(w * (wide ? 0.1 : 0.17), h * (h < 700 && !wide ? 0.09 : 0.15))

      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = '#030406'
      ctx.fillRect(0, 0, w, h)
      for (const [x, y, s, a] of stars) {
        ctx.fillStyle = `rgba(220,230,245,${a})`
        ctx.fillRect(x * w, y * h, s, s)
      }

      const half = (front) => {
        ctx.globalCompositeOperation = 'lighter'
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(-0.08)
        for (const p of disk) {
          const from = (p.a + (t * 0.5) / p.r ** 1.5) % TAU
          if ((from < Math.PI) !== front) continue
          ctx.strokeStyle = color(p.r, p.alpha)
          ctx.lineWidth = p.w * R
          ctx.beginPath()
          ctx.ellipse(0, 0, p.r * R, p.r * R * 0.16, 0, from, from + p.len)
          ctx.stroke()
        }
        ctx.restore()
      }

      // 중력 렌즈: 뒤쪽 원반의 빛이 위아래로 휘어 보이는 고리
      ctx.globalCompositeOperation = 'lighter'
      for (let i = 0; i < 90; i++) {
        const k = i / 90
        const r = R * (1.04 + k * 0.62)
        ctx.lineWidth = R * 0.012
        ctx.strokeStyle = color(1.2 + k * 2, 0.2 * (1 - k))
        ctx.beginPath()
        ctx.arc(cx, cy, r, Math.PI, TAU)
        ctx.stroke()
        ctx.strokeStyle = color(1.2 + k * 2, 0.09 * (1 - k))
        ctx.beginPath()
        ctx.arc(cx, cy, R * (1.03 + k * 0.28), 0, Math.PI)
        ctx.stroke()
      }

      half(false)

      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = '#000'
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, TAU)
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,240,214,.9)'
      ctx.lineWidth = R * 0.018
      ctx.stroke()

      half(true)
    }

    function loop(time) {
      draw(time)
      frame = !still.matches && visible ? requestAnimationFrame(loop) : 0
    }
    function start() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(loop)
    }
    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      start()
    }

    const sizeObserver = new ResizeObserver(resize)
    sizeObserver.observe(canvas)
    // 화면 밖에서는 애니메이션을 멈춰 배터리를 아낌
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    viewObserver.observe(canvas)
    still.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      viewObserver.disconnect()
      still.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={ref} className="space" aria-hidden="true" />
}
