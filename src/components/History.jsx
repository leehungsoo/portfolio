import { career, education } from '../data.js'

function Log({ items }) {
  return (
    <ol className="log">
      {items.map((item) => (
        <li key={item.period}>
          <p className="log-period">{item.period}</p>
          <h4>{item.place}</h4>
          <p className="log-job">{item.job}</p>
          {item.details && (
            <ul className="duties">
              {item.details.map((text) => <li key={text}>{text}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}

export default function History() {
  return (
    <section id="history" className="section">
      <h2>항해 일지</h2>
      <h3 className="log-title">경력</h3>
      <Log items={career} />
      <h3 className="log-title">교육</h3>
      <Log items={education} />
    </section>
  )
}
