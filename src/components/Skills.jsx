export default function Skills({ groups }) {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section__head">
          <h2 id="skills-title">Skills</h2>
          <p>Tools I use to take an idea from schema to interface.</p>
        </div>

        <div className="skills">
          {groups.map((group) => (
            <div className="skills__row" key={group.group}>
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
