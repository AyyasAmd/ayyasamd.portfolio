export default function Achievements({ items }) {
  return (
    <section className="section" id="achievements" aria-labelledby="achievements-title">
      <div className="container">
        <div className="section__head">
          <h2 id="achievements-title">Achievements</h2>
          <p>Results that came with the work.</p>
        </div>

        <ul className="achievements">
          {items.map((item) => (
            <li key={item.title}>
              <span className="achievements__label">{item.label}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
