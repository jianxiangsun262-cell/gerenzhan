import { useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../data/site'
import type { Project } from '../data/site'
import { gsap, scrollToPosition, ScrollTrigger } from '../lib/engine'
import { frameNavigate } from '../lib/transition'
import { SelectionBrackets } from './SelectionBrackets'

type ShowcaseCardProps = {
  project: Project
  index: number
  activeIndex: number
  onOpen: (event: MouseEvent<HTMLAnchorElement>, project: Project) => void
}

function ShowcaseCard({ project, index, activeIndex, onOpen }: ShowcaseCardProps) {
  const isActive = index === activeIndex
  return (
    <article
      className={`showcase__card ${isActive ? 'is-active' : ''}`}
      data-showcase-card
      aria-hidden={!isActive}
    >
      <Link
        to={`/work/${project.slug}?from=${project.slug}`}
        className="showcase__card-link"
        aria-label={`查看项目：${project.title}`}
        tabIndex={isActive ? 0 : -1}
        onClick={(event) => onOpen(event, project)}
      >
        <div className="showcase__frame">
          <img
            src={project.cover}
            alt={project.coverAlt}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <span className="showcase__frame-veil" aria-hidden="true" />
          <span className="showcase__frame-grid" aria-hidden="true" />
          <SelectionBrackets className="showcase__brackets" />
          <span className="showcase__frame-tag" aria-hidden="true">
            F{project.index} / {project.latin}
          </span>
          <span className="showcase__frame-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </Link>
    </article>
  )
}

export function WorkShowcase() {
  const navigate = useNavigate()
  const location = useLocation()
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)
  const lastProgress = useRef(0)
  const total = projects.length

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-showcase-card]'))
    const bar = barRef.current

    const update = (progress: number) => {
      lastProgress.current = progress
      const pos = progress * (total - 1)
      const nextActive = Math.min(total - 1, Math.max(0, Math.round(pos)))
      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive
        setActive(nextActive)
      }
      cards.forEach((card, index) => {
        const offset = index - pos
        const distance = Math.abs(offset)
        const activeDistance = Math.abs(index - nextActive)
        const visible = distance < 2.45
        let opacity = 0
        if (visible) {
          opacity =
            activeDistance === 0
              ? 1
              : gsap.utils.interpolate(1, 0.16, Math.min(distance / 2.35, 1))
        }
        gsap.set(card, {
          yPercent: offset * 56,
          rotateX: -offset * 26,
          scale: 1 - Math.min(distance * 0.14, 0.34),
          opacity,
          zIndex: 30 - Math.round(activeDistance * 4),
          pointerEvents: activeDistance === 0 ? 'auto' : 'none',
        })
      })
      if (bar) gsap.set(bar, { scaleX: progress })
    }

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => update(self.progress),
    })
    update(trigger.progress || lastProgress.current)

    const workSlug = new URLSearchParams(location.search).get('work')
    const targetIndex = projects.findIndex((project) => project.slug === workSlug)
    let restoreTimer: number | undefined
    if (targetIndex >= 0) {
      restoreTimer = window.setTimeout(() => {
        if (!track.isConnected) return
        ScrollTrigger.refresh()
        const startY = window.scrollY + track.getBoundingClientRect().top
        const travel = Math.max(0, track.offsetHeight - window.innerHeight)
        const targetProgress = total > 1 ? targetIndex / (total - 1) : 0
        update(targetProgress)
        scrollToPosition(startY + travel * targetProgress, true)
        ScrollTrigger.update()
      }, 160)
    }

    return () => {
      if (restoreTimer) window.clearTimeout(restoreTimer)
      trigger.kill()
      gsap.killTweensOf(cards)
    }
  }, [location.search, total])

  const openProject = (event: MouseEvent<HTMLAnchorElement>, project: Project) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    frameNavigate(navigate, `/work/${project.slug}?from=${project.slug}`)
  }

  return (
    <div
      className="showcase"
      ref={trackRef}
      style={{ height: `${total * 100}svh` }}
      aria-label="精选项目展示"
    >
      <div className="showcase__stage">
        <div className="showcase__aura" aria-hidden="true" />
        <div className="shell showcase__shell">
          <div className="showcase__bar">
            <span className="showcase__bar-label">
              <i className="status-dot" aria-hidden="true" />
              PROJECT INDEX / 2025-2026
            </span>
            <span className="showcase__bar-label showcase__bar-label--right">
              SCROLL TO ADVANCE&nbsp;&nbsp;·&nbsp;&nbsp;{String(active + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="showcase__layout">
            <div className="showcase__side showcase__side--left">
              <div className="showcase__count" aria-hidden="true">
                <span className="showcase__count-now">{String(active + 1).padStart(2, '0')}</span>
                <span className="showcase__count-sep">/</span>
                <span>{String(total).padStart(2, '0')}</span>
              </div>
              <div className="showcase__infos">
                {projects.map((project, index) => (
                  <article
                    key={project.slug}
                    className={`showcase__info ${index === active ? 'is-active' : ''}`}
                    aria-hidden={index !== active}
                  >
                    <p className="showcase__kicker">
                      <span>F{project.index}</span>
                      {project.category}
                    </p>
                    <h3 className="showcase__title">{project.title}</h3>
                    <p className="showcase__latin" lang="en">
                      {project.latin}
                    </p>
                    <p className="showcase__summary">{project.summary}</p>
                    <ul className="showcase__roles" aria-label="职责">
                      {project.roles.map((role) => (
                        <li key={role}>{role}</li>
                      ))}
                    </ul>
                    <Link
                      to={`/work/${project.slug}?from=${project.slug}`}
                      className="showcase__open"
                      tabIndex={index === active ? 0 : -1}
                      onClick={(event) => openProject(event, project)}
                    >
                      <span>查看完整项目</span>
                      <i aria-hidden="true" />
                      <b aria-hidden="true">↗</b>
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            <div className="showcase__deck">
              {projects.map((project, index) => (
                <ShowcaseCard
                  key={project.slug}
                  project={project}
                  index={index}
                  activeIndex={active}
                  onOpen={openProject}
                />
              ))}
            </div>

            <div className="showcase__side showcase__side--right">
              <span className="showcase__vertical" aria-hidden="true">
                FROM CONCEPT TO FINAL FRAME
              </span>
              <div className="showcase__metas">
                {projects.map((project, index) => (
                  <dl
                    key={project.slug}
                    className={`showcase__meta ${index === active ? 'is-active' : ''}`}
                    aria-hidden={index !== active}
                  >
                    <div>
                      <dt>YEAR</dt>
                      <dd>{project.year}</dd>
                    </div>
                    <div>
                      <dt>FORMAT</dt>
                      <dd>{project.duration}</dd>
                    </div>
                    <div>
                      <dt>ROLE</dt>
                      <dd>{project.roles.join(' / ')}</dd>
                    </div>
                    <div>
                      <dt>FRAME</dt>
                      <dd>{project.caption}</dd>
                    </div>
                  </dl>
                ))}
              </div>
              <span className="showcase__hint" aria-hidden="true">
                KEEP SCROLLING
              </span>
            </div>
          </div>

          <div className="showcase__progress" aria-hidden="true">
            <span className="showcase__progress-track">
              <i ref={barRef} />
            </span>
            <span className="showcase__progress-label">F 01 — F 05 / 2025 — 2026</span>
          </div>
        </div>
      </div>
    </div>
  )
}
