import { Fragment, useLayoutEffect, useRef } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { SelectionBrackets } from '../components/SelectionBrackets'
import { nextProject, projectBySlug, site, type Project } from '../data/site'
import { refreshScroll, scrollToTop, setupReveals } from '../lib/engine'
import { frameNavigate } from '../lib/transition'
import { NotFound } from './NotFound'

function CutRuler({ project }: { project: Project }) {
  const timeline = project.timeline
  if (!timeline) return null
  return (
    <figure className="cut-ruler" data-reveal>
      <figcaption>
        <span>时间轴 / {timeline.durationSec}s</span>
        <span>硬切点</span>
      </figcaption>
      <div className="cut-ruler__track">
        <span className="cut-ruler__base" />
        {timeline.cuts.map((cut, index) => (
          <span
            className={`cut-ruler__cut${index % 2 === 1 ? ' is-low' : ''}`}
            key={`${cut.at}-${cut.label}`}
            style={{ left: `${(cut.at / timeline.durationSec) * 100}%` }}
          >
            <i />
            <b>{cut.at}s</b>
            <span>{cut.label}</span>
          </span>
        ))}
        <span className="cut-ruler__end">
          <b>{timeline.durationSec}s</b>
        </span>
      </div>
    </figure>
  )
}

function BreakableValue({ value }: { value: string }) {
  return (
    <>
      {value.split(' / ').map((part, index) => (
        <Fragment key={`${part}-${index}`}>
          {index > 0 && (
            <>
              {'\u00a0/\u00a0'}
              <wbr />
            </>
          )}
          {part.replaceAll(' ', '\u00a0')}
        </Fragment>
      ))}
    </>
  )
}

export function WorkCase() {
  const { slug } = useParams<{ slug: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const mainRef = useRef<HTMLElement>(null)
  const project = projectBySlug(slug)

  useLayoutEffect(() => {
    scrollToTop(true)
    const scope = mainRef.current
    if (!scope) return
    refreshScroll()
    return setupReveals(scope)
  }, [slug])

  if (!project) return <NotFound />

  const next = nextProject(project.slug)

  const handleNext = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    frameNavigate(navigate, `/work/${next.slug}${location.search}`)
  }

  return (
    <>
      <Seo
        title={`${project.title} / 孙健翔`}
        description={`${project.category}，${project.year}。${project.summary}`}
        image={project.cover}
        type="article"
      />
      <main className="case" id="main-content" ref={mainRef} tabIndex={-1}>
        <div className="case__hero">
          <div className="shell">
            <div className="case__topline">
              <span>
                F{project.index} / {project.year}
              </span>
            </div>

            <div className="case__heading">
              <p className="case__meta" data-reveal>
                {project.category}
                <span>/</span>
                {project.duration}
              </p>
              <p className="display-en case__display" data-reveal="display" aria-hidden="true">
                {project.latin}
              </p>
              <h1 className="case__title" data-reveal="clip">
                {project.title}
              </h1>
            </div>

            {project.video && (
              <figure className="case__video case__video--lead" data-reveal="scan">
                <div className="case__video-frame">
                  <video
                    controls
                    preload="none"
                    playsInline
                    poster={project.cover}
                    aria-label={`${project.title} 成片，${project.duration}`}
                  >
                    <source src={project.video} type="video/mp4" />
                    当前浏览器无法播放这段视频。
                  </video>
                </div>
                <figcaption>
                  <span>
                    {project.latin} / {project.duration}
                  </span>
                  <span>成片 / {project.year}</span>
                </figcaption>
              </figure>
            )}

            <div className="case__intro-grid">
              <p className="case__lead" data-reveal>
                {project.brief}
              </p>
              <dl className="case__facts" data-reveal>
                <div>
                  <dt>YEAR</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>DURATION</dt>
                  <dd>{project.duration}</dd>
                </div>
                <div>
                  <dt>ROLE</dt>
                  <dd>{project.roles.join(' / ')}</dd>
                </div>
                <div>
                  <dt>FORMAT</dt>
                  <dd>{project.aspect.replace(' / ', ':')}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <section className="case__section" aria-labelledby="approach-title">
          <div className="shell">
            <header className="case__section-head">
              <span>01 / 路径</span>
              <h2 id="approach-title" className="case__section-title">
                <span className="display-en case__section-en" data-reveal="display">
                  Process
                </span>
                <span className="case__section-cn" data-reveal="clip" data-reveal-delay="0.06">
                  怎么做，才留下这一帧。
                </span>
              </h2>
            </header>
            <ol
              className={`case__approach${project.approach.length === 4 ? ' case__approach--four' : ''}`}
              data-reveal-group
            >
              {project.approach.map((item, index) => (
                <li key={item.title} data-reveal="card">
                  <span className="case__step">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="case__section case__section--specs" aria-labelledby="specs-title">
          <div className="shell">
            <header className="case__section-head">
              <span>02 / 规格</span>
              <h2 id="specs-title" className="case__section-title">
                <span className="display-en case__section-en" data-reveal="display">
                  Specs
                </span>
                <span className="case__section-cn" data-reveal="clip" data-reveal-delay="0.06">
                  成片规格。
                </span>
              </h2>
            </header>
            <dl className="case__specs" data-reveal-group>
              {project.specs.map((spec) => (
                <div key={spec.label} data-reveal="card">
                  <dt>{spec.label}</dt>
                  <dd>
                    <BreakableValue value={spec.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <CutRuler project={project} />
          </div>
        </section>

        {project.gallery && project.gallery.length > 0 && (
          <section className="case__section case__section--gallery" aria-labelledby="gallery-title">
            <div className="shell">
              <header className="case__section-head">
                <span>STILLS / 画面索引</span>
                <h2 id="gallery-title" className="case__section-title">
                  <span className="display-en case__section-en" data-reveal="display">
                    Stills
                  </span>
                  <span className="case__section-cn" data-reveal="clip" data-reveal-delay="0.06">
                    从画面里，看做法。
                  </span>
                </h2>
              </header>
              <div className="case__gallery" data-reveal-group>
                {project.gallery.map((media, index) => (
                  <figure key={media.src} data-reveal="media">
                    <img
                      src={media.src}
                      alt={media.alt}
                      width={1600}
                      height={900}
                      data-parallax
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>
                      <span>STILL / 0{index + 1}</span>
                      <span>{media.label}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="case__section case__section--outcomes" aria-labelledby="outcomes-title">
          <div className="shell">
            <header className="case__section-head">
              <span>03 / 结果</span>
              <h2 id="outcomes-title" className="case__section-title">
                <span className="display-en case__section-en" data-reveal="display">
                  Results
                </span>
                <span className="case__section-cn" data-reveal="clip" data-reveal-delay="0.06">
                  能数得清的结果。
                </span>
              </h2>
            </header>
            <dl className="case__outcomes" data-reveal-group>
              {project.outcomes.map((outcome) => (
                <div key={outcome.label} data-reveal="card">
                  <dt>{outcome.label}</dt>
                  <dd>{outcome.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="case__next" aria-label="下一个项目">
          <div className="shell">
            <Link to={`/work/${next.slug}${location.search}`} className="case__next-card" onClick={handleNext}>
              <div className="case__next-media" aria-hidden="true">
                <img src={next.cover} alt="" width={1600} height={900} loading="lazy" decoding="async" />
                <span className="case__next-grid" />
                <SelectionBrackets className="case__next-brackets" />
              </div>
              <div className="case__next-info">
                <span className="case__next-label">NEXT / 下一帧</span>
                <h2>{next.title}</h2>
                <span className="case__next-latin">{next.latin}</span>
                <span className="case__next-arrow" aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          </div>
        </section>

        <div className="case__foot shell">
          <a href={`mailto:${site.email}`}>一起做下一帧 ↗</a>
          <span>
            PROJECT F{project.index} / {project.year}
          </span>
        </div>
      </main>
    </>
  )
}
