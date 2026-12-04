import { useRef, useState } from 'react'

// 프로젝트의 시연 영상과 화면 캡처. 화면을 누르면 크게 보여 줍니다.
export default function Media({ groups }) {
  const dialog = useRef(null)
  const [view, setView] = useState({ group: 0, shot: 0 })
  const shots = groups[view.group].shots
  const current = shots[view.shot]

  function open(group, shot) {
    setView({ group, shot })
    dialog.current.showModal()
  }
  function move(step) {
    setView((v) => {
      const length = groups[v.group].shots.length
      return { ...v, shot: (v.shot + step + length) % length }
    })
  }
  function onKeyDown(event) {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  return (
    <div className="media">
      {groups.map((group, g) => (
        <section key={group.title} className={`media-group media-${group.type}`}>
          <h4>{group.title}</h4>
          <div className="media-body">
            {group.video && (
              <video controls muted playsInline preload="none" poster={group.video.poster} aria-label={`${group.title} 시연 영상`}>
                <source src={group.video.src} type="video/mp4" />
              </video>
            )}
            <ul className="shots">
              {group.shots.map((shot, s) => (
                <li key={shot.src}>
                  <button type="button" onClick={() => open(g, s)}>
                    <img src={shot.src} alt="" loading="lazy" />
                    <span>{shot.caption}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* 배경(dialog 자체)을 누르면 닫힘 */}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="화면 크게 보기"
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <figure>
          <img src={current.src} alt={current.caption} />
          <figcaption>{current.caption} ({view.shot + 1}/{shots.length})</figcaption>
        </figure>
        <div className="lightbox-actions">
          <button type="button" className="btn" onClick={() => move(-1)}>이전</button>
          <button type="button" className="btn" onClick={() => dialog.current.close()}>닫기</button>
          <button type="button" className="btn" onClick={() => move(1)}>다음</button>
        </div>
      </dialog>
    </div>
  )
}
