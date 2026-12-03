import { useState } from 'react'
import { profile } from '../data.js'

export default function Contact() {
  const [status, setStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('이메일 주소를 복사했습니다.')
    } catch {
      setStatus('복사하지 못했습니다. 주소를 길게 누르거나 드래그해서 복사해 주세요.')
    }
  }

  return (
    <section id="contact" className="contact">
      <h2>팀에 합류할 준비 완료</h2>
      <p className="contact-email">{profile.email}</p>
      <div className="actions">
        <a className="btn btn-primary" href={`mailto:${profile.email}`}><span>메일 보내기</span></a>
        <button className="btn" type="button" onClick={copyEmail}><span>주소 복사</span></button>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span></a>
      </div>
      <p className="status" role="status">{status}</p>
    </section>
  )
}
