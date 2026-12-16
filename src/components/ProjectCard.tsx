import { Link, useNavigate } from 'react-router-dom'
import type { Project } from '../data/site'
import { frameNavigate } from '../lib/transition'
import { SelectionBrackets } from './SelectionBrackets'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate()

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    frameNavigate(navigate, `/work/${project.slug}?from=${project.slug}`)
  }

  return (
    <article className={`project project--${project.layout}`} id={`project-${project.slug}`}>
      <Link
        to={`/work/${project.slug}?from=${project.slug}`}
        className="project__card"
        onClick={handleClick}
      >
        <div className="project__info" data-reveal="up">
          <div className="project__kicker">
            <span className="project__index">F{project.index}</span>
            <span>{project.category}</span>
            <span className="project__year">{project.year}</span>
          </div>
          <div className="project__title-row">
            <h3 className="project__title">{project.title}</h3>
            <span className="project__latin" aria-hidden="true">
              {project.latin}
            </span>
          </div>
          <p className="project__summary">{project.summary}</p>
          <div className="project__meta">
            <ul className="project__roles" aria-label="职责">
              {project.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
            <span className="project__duration">{project.duration}</span>
          </div>
          <span className="project__open" aria-hidden="true">
            <i />
            查看完整项目
            <span>↗</span>
          </span>
          <span className="sr-only">查看项目详情</span>
        </div>

        <div className="project__media" data-reveal="scan">
          <div className="project__frame" style={{ aspectRatio: project.aspect }}>
            <img
              src={project.cover}
              alt={project.coverAlt}
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <span className="project__veil" aria-hidden="true" />
            <span className="project__grid" aria-hidden="true" />
            <SelectionBrackets className="project__brackets" />
            <span className="project__tag" aria-hidden="true">
              {project.conceptFrame ? 'CONCEPT FRAME' : 'FILM STILL'} / F{project.index}
            </span>
            <span className="project__arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
