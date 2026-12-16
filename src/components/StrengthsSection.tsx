import { strengths, tools } from '../data/site'

export function StrengthsSection() {
  return (
    <section className="strengths strengths-new section" id="strengths" aria-labelledby="strengths-title">
      <div className="shell">
        <header className="strengths-new__head">
          <div>
            <p className="section-tag" data-reveal>
              <span>03</span>
              <span>能力 / CAPABILITIES</span>
            </p>
            <h2
              id="strengths-title"
              className="display-en strengths-new__display"
              data-reveal="display"
            >
              Capabilities
            </h2>
            <p className="strengths-new__cn" data-reveal="clip" data-reveal-delay="0.06">
              把关键的事，
              <br />
              做成标准。
            </p>
          </div>
          <p className="strengths-new__lead" data-reveal>
            成片、视觉、节奏、交付、传播与协作；每一条都落在具体数字上。
          </p>
        </header>

        <div className="strength-cards" data-reveal-group>
          {strengths.map((item, index) => (
            <article
              className={`strength-card strength-card--${item.key}`}
              key={item.key}
              data-reveal="card"
            >
              <header className="strength-card__head">
                <span className="strength-card__tag">{item.tag}</span>
                <span className="strength-card__index">
                  {String(index + 1).padStart(2, '0')} / 06
                </span>
              </header>

              <h3>{item.title}</h3>
              <p className="strength-card__body">{item.body}</p>

              <dl className="strength-card__metrics">
                {item.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="strength-card__note">
                <i aria-hidden="true" />
                {item.note}
              </p>
            </article>
          ))}
        </div>

        <div className="strengths-new__tools" data-reveal="clip">
          <span className="strengths-new__tools-label">TOOLS</span>
          <ul>
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
