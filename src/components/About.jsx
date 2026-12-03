import { strengths } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section">
      <h2>탐사자 소개</h2>
      <ul className="strengths">
        {strengths.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
