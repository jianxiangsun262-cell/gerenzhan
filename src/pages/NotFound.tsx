import { useLayoutEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { SelectionBrackets } from '../components/SelectionBrackets'
import { scrollToTop, setupReveals } from '../lib/engine'
import { frameNavigate } from '../lib/transition'

export function NotFound() {
  const mainRef = useRef<HTMLElement>(null)
  const navigate = useNavigate()

  useLayoutEffect(() => {
    scrollToTop(true)
    const scope = mainRef.current
    if (!scope) return
    return setupReveals(scope)
  }, [])

  const handleNavigate = (to: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    frameNavigate(navigate, to)
  }

  return (
    <>
      <Seo
        title="这一帧是空的 / 孙健翔"
        description="这一页没有画面。回到孙健翔的作品集首页，继续看五个项目。"
        noindex
      />
      <main className="nf" id="main-content" ref={mainRef} tabIndex={-1}>
        <div className="nf__bg" aria-hidden="true">
          <span>404</span>
        </div>
        <div className="nf__inner shell">
          <div className="nf__grid" aria-hidden="true" data-reveal>
            {Array.from({ length: 9 }).map((_, index) => (
              <i key={index} className={index === 4 ? 'is-empty' : ''}>
                {index === 4 && <SelectionBrackets />}
              </i>
            ))}
          </div>
          <div className="nf__copy">
            <p className="nf__tag" data-reveal>
              ERROR / 404
            </p>
            <p className="display-en nf__display" data-reveal="display" aria-hidden="true">
              Not Found
            </p>
            <h1 data-reveal="clip">
              九格里，
              <br />
              这一帧是空的。
            </h1>
            <p className="nf__lede" data-reveal>
              这一页没有画面。还有五个项目，等着被打开。
            </p>
            <div className="nf__actions" data-reveal>
              <Link to="/" className="cta" onClick={handleNavigate('/')}>
                <span>回到首页</span>
                <i aria-hidden="true">↗</i>
              </Link>
              <Link to="/#work" className="nf__link" onClick={handleNavigate('/#work')}>
                查看作品
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
