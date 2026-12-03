import { history } from '../data.js'

export default function History() {
  return (
    <section id="history" className="section">
      <h2>전적 기록</h2>
      <ol className="matches">
        {history.map((item) => (
          <li key={item.period}>
            <p className="match-period">{item.period}</p>
            <div>
              <h3>{item.place}</h3>
              <p>{item.text}</p>
            </div>
            <p className="match-job">{item.job}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
