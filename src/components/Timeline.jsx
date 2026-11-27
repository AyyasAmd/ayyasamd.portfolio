export default function Timeline({ items }) {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <div className="container">
        <div className="section__head">
          <h2 id="education-title">Education</h2>
          <p>Formal training in software engineering, from diploma to degree.</p>
        </div>

        <ol className="timeline">
          {items.map((item) => (
            <li key={`${item.year}-${item.title}`}>
              <span className="timeline__year">{item.year}</span>
              <div className="timeline__body">
                <h3>{item.title}</h3>
                <p>{item.place}</p>
                {item.note ? <p className="timeline__note">{item.note}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
