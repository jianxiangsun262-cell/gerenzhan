import { site } from '../data/site'
import { scrollToTop } from '../lib/engine'

export function ContactSection() {
  return (
    <section className="contact contact-new" id="contact" aria-labelledby="contact-title">
      <div className="contact-new__aura" aria-hidden="true" />

      <div className="shell contact-new__inner">
        <header className="contact-new__top">
          <p className="section-tag" data-reveal>
            <span>04</span>
            <span>联系 / CONTACT</span>
          </p>
          <span className="contact-new__now" data-reveal>
            <span className="status-dot" aria-hidden="true" />
            NOW / {site.location}
          </span>
        </header>

        <div className="contact-new__center">
          <span className="contact-new__star" aria-hidden="true">
            ✳
          </span>
          <h2 id="contact-title" className="contact-new__title" data-reveal="display">
            THANK YOU
          </h2>
        </div>

        <div className="contact-new__grid" data-reveal-group>
          <div className="contact-new__block" data-reveal="card">
            <span className="contact-new__label">CONTACT</span>
            <a href={`mailto:${site.email}`}>
              {site.email}
              <i aria-hidden="true">↗</i>
            </a>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </div>

          <div className="contact-new__done" aria-hidden="true" data-reveal="card">
            <i />
            <span>DONE</span>
          </div>

          <div className="contact-new__block contact-new__block--right" data-reveal="card">
            <span className="contact-new__label">BASED</span>
            <p>{site.location}</p>
            <p>{site.school}</p>
          </div>
        </div>

        <footer className="contact-new__foot">
          <span>© 2026 孙健翔</span>
          <span>SUN JIANXIANG / AIGC VISUAL DESIGN</span>
          <button type="button" className="contact-new__back" onClick={() => scrollToTop()}>
            回到顶部
            <i aria-hidden="true">↑</i>
          </button>
        </footer>
      </div>
    </section>
  )
}
