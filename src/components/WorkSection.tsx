import { projects } from '../data/site'
import { ProjectCard } from './ProjectCard'
import { WorkShowcase } from './WorkShowcase'

type WorkSectionProps = {
  interactive?: boolean
}

export function WorkSection({ interactive = true }: WorkSectionProps) {
  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <div className="shell">
        <header className="work__head">
          <div className="section-tag" data-reveal>
            <span>02</span>
            <span>精选项目 / SELECTED WORK</span>
          </div>
          <h2 id="work-title" className="display-en work__display" data-reveal="display">
            <span>Selected</span> <em>Works</em>
          </h2>
          <div className="work__headline">
            <p className="work__headline-cn" data-reveal="clip">
              五次，
              <br />
              从模糊到定帧。
            </p>
            <p className="work__headline-desc" data-reveal>
              五个项目，五套约束。每个项目都从一批候选画面开始，最后留下能被播放的那一帧。
            </p>
          </div>
        </header>
      </div>

      {interactive ? (
        <WorkShowcase />
      ) : (
        <div className="shell">
          <div className="work__list">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}

      <div className="shell">
        <div className="work__foot" data-reveal>
          <span>INDEX</span>
          <span>F01 / F05</span>
          <span>2025 / 2026</span>
        </div>
      </div>
    </section>
  )
}
