import { about, site, stats } from '../data/site'
import { withBase } from '../lib/assets'

export function AboutSection() {
  return (
    <section className="about about-new section" id="about" aria-labelledby="about-title">
      <div className="shell">
        <header className="about-new__head">
          <h2 id="about-title" className="about-new__title" data-reveal="display">
            About me
            <i aria-hidden="true">✳</i>
          </h2>
          <p className="about-new__aside" data-reveal>
            {site.school}
            <span>
              {site.major} / {site.grade}
            </span>
          </p>
        </header>

        <div className="about-new__grid">
          <div className="about-new__info">
            <section className="about-row" aria-labelledby="profile-title">
              <div className="about-row__label">
                <h3 id="profile-title">Profile</h3>
                <span>个人简介</span>
              </div>

              <div className="about-profile-wrap">
                <dl className="about-profile" data-reveal-group>
                  <div data-reveal="card">
                    <dt>毕业院校</dt>
                    <dd>
                      {site.school} · {site.major} · {site.grade}
                    </dd>
                  </div>
                  <div data-reveal="card">
                    <dt>方向</dt>
                    <dd>AI 广告短片 / 宣传片 / 活动影像</dd>
                  </div>
                  <div data-reveal="card">
                    <dt>所在地</dt>
                    <dd>{site.location}</dd>
                  </div>
                  <div data-reveal="card">
                    <dt>联系方式</dt>
                    <dd className="about-profile__contact">
                      <a href={`mailto:${site.email}`}>{site.email}</a>
                      <a href={site.phoneHref}>{site.phoneDisplay}</a>
                    </dd>
                  </div>
                </dl>

                <p className="about-new__intro" data-reveal="clip">
                  {about.intro}
                </p>
              </div>
            </section>

            <section className="about-row" aria-labelledby="experience-title">
              <div className="about-row__label">
                <h3 id="experience-title">Experience</h3>
                <span>经历</span>
              </div>

              <ol className="about-exp" data-reveal-group>
                {about.experience.map((item) => (
                  <li key={item.title} data-reveal="card">
                    <span className="about-exp__num">{item.index}</span>
                    <div className="about-exp__main">
                      <h4>{item.title}</h4>
                      <p>{item.body}</p>
                    </div>
                    <span className="about-exp__meta">{item.meta}</span>
                  </li>
                ))}
              </ol>
            </section>

            <p className="about-new__note" data-reveal="clip">
              <span aria-hidden="true">“</span>
              {about.note}
              <span aria-hidden="true">”</span>
            </p>
          </div>

          <figure className="about-new__portrait" data-reveal="media">
            <div className="about-new__photo">
              <img
                src={withBase('/media/portrait-life.webp')}
                alt="孙健翔，广州美术学院智能工程与创意设计专业 2025 级本科生"
                width={1200}
                height={1600}
                data-parallax
                loading="lazy"
                decoding="async"
              />
              <span className="about-new__photo-tag" aria-hidden="true">
                SJX / 2026
              </span>
            </div>
            <figcaption>
              <span>孙健翔</span>
              <span>广州，2026</span>
            </figcaption>
          </figure>
        </div>

        <dl className="stats about-new__stats" aria-label="项目数据" data-reveal-group>
          {stats.map((stat) => (
            <div className="stat" key={stat.label} data-reveal="card">
              <dt>{stat.label}</dt>
              <dd>
                <span className="stat__value">
                  {stat.value}
                  {stat.unit && <small>{stat.unit}</small>}
                </span>
                <span className="stat__note">{stat.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
