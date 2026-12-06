import { useId } from 'react'

// 프로젝트마다 다른 질감의 행성: gas(줄무늬 가스 행성), ocean(바다와 대륙), ring(얼음 행성과 고리)
export default function Planet({ kind = 'ocean', colors, className = '' }) {
  const [light, dark] = colors
  const uid = useId().replace(/:/g, '')
  const id = (name) => `${uid}-${name}`
  const url = (name) => `url(#${id(name)})`
  const ring = kind === 'ring'

  return (
    <svg
      className={`planet ${className}`}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={id('sphere')}><circle cx="100" cy="100" r="64" /></clipPath>
        <clipPath id={id('front')}><rect x="0" y="100" width="200" height="100" /></clipPath>
        <radialGradient id={id('base')} cx="32%" cy="30%" r="85%">
          <stop offset="0" stopColor={light} />
          <stop offset=".6" stopColor={dark} />
          <stop offset="1" stopColor="#05060a" />
        </radialGradient>
        <radialGradient id={id('shade')} cx="30%" cy="28%" r="88%">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset=".5" stopColor="#000" stopOpacity=".12" />
          <stop offset="1" stopColor="#02030a" stopOpacity=".9" />
        </radialGradient>
        <filter id={id('glow')} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={id('warp')} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.07" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={id('land')} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" seed="9" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.36  0 0 0 0 0.56  0 0 0 0 0.32  26 0 0 0 -13.4" />
        </filter>
        <filter id={id('cloud')} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.014 0.04" numOctaves="5" seed="2" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.2 0 0 0 -1.35" />
        </filter>
        <filter id={id('frost')} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.012" numOctaves="4" seed="6" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.26  0 0 0 0 0.36  3 0 0 0 -1.15" />
        </filter>
      </defs>

      {/* 대기 */}
      <circle cx="100" cy="100" r="67" fill="none" stroke={light} strokeWidth="5" opacity=".45" filter={url('glow')} />

      {/* 고리 뒷부분 */}
      {ring && (
        <g transform="rotate(-18 100 100)" fill="none">
          <ellipse cx="100" cy="100" rx="96" ry="25" stroke={light} strokeWidth="5" opacity=".55" />
          <ellipse cx="100" cy="100" rx="85" ry="22" stroke="#cfd8e0" strokeWidth="3" opacity=".4" />
          <ellipse cx="100" cy="100" rx="76" ry="19.5" stroke={light} strokeWidth="4" opacity=".5" />
        </g>
      )}

      {/* 구체 */}
      <circle cx="100" cy="100" r="64" fill={url('base')} />
      <g clipPath={url('sphere')}>
        {kind === 'gas' && (
          <g filter={url('warp')}>
            <rect x="20" y="30" width="160" height="140" fill={dark} opacity=".5" />
            {[
              [44, 9, 0.55], [58, 6, 0.4], [68, 12, 0.7], [84, 7, 0.35], [94, 14, 0.65],
              [112, 8, 0.4], [124, 12, 0.6], [140, 7, 0.35], [150, 10, 0.5],
            ].map(([y, h, o]) => (
              <rect key={y} x="20" y={y} width="160" height={h} fill={light} opacity={o} />
            ))}
            <ellipse cx="122" cy="116" rx="15" ry="8" fill="#b4532c" opacity=".85" />
            <ellipse cx="122" cy="116" rx="9" ry="4.5" fill="#e0895a" opacity=".7" />
          </g>
        )}

        {kind === 'ocean' && (
          <>
            <rect x="30" y="30" width="140" height="140" fill={dark} opacity=".35" />
            <rect x="30" y="30" width="140" height="140" filter={url('land')} />
            <rect x="30" y="30" width="140" height="140" filter={url('cloud')} opacity=".8" />
            <ellipse cx="100" cy="34" rx="34" ry="9" fill="#fff" opacity=".8" filter={url('glow')} />
            <ellipse cx="100" cy="166" rx="28" ry="8" fill="#fff" opacity=".7" filter={url('glow')} />
          </>
        )}

        {kind === 'ring' && (
          <>
            <rect x="30" y="30" width="140" height="140" filter={url('frost')} />
            <g fill="none" stroke="#4b5866" strokeOpacity=".55" strokeWidth="1.2">
              <circle cx="80" cy="82" r="9" />
              <circle cx="116" cy="120" r="6" />
              <circle cx="74" cy="124" r="4.5" />
              <circle cx="126" cy="76" r="5" />
            </g>
          </>
        )}
        <circle cx="100" cy="100" r="64" fill={url('shade')} />
      </g>

      {/* 고리 앞부분: 구체 위를 지나감 */}
      {ring && (
        <g transform="rotate(-18 100 100)" fill="none">
          <g clipPath={url('front')}>
            <ellipse cx="100" cy="100" rx="96" ry="25" stroke={light} strokeWidth="5" opacity=".9" />
            <ellipse cx="100" cy="100" rx="85" ry="22" stroke="#e4ebf1" strokeWidth="3" opacity=".6" />
            <ellipse cx="100" cy="100" rx="76" ry="19.5" stroke={light} strokeWidth="4" opacity=".8" />
          </g>
        </g>
      )}
    </svg>
  )
}
