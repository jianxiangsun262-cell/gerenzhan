import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { navItems, site } from '../data/site'
import {
  ScrollTrigger,
  resumeScroll,
  scrollToSelector,
  scrollToTop,
  stopScroll,
} from '../lib/engine'
import { frameNavigate } from '../lib/transition'
import { FrameLogo } from './FrameLogo'
import { withBase } from '../lib/assets'

export function SiteHeader() {
  const location = useLocation()
  const navigate = useNavigate()
  const headerRef = useRef<HTMLElement>(null)
  const onHome = location.pathname === '/'
  const isCase = location.pathname.startsWith('/work/')
  const fromProject = isCase ? new URLSearchParams(location.search).get('from') : null
  const workBackTo = fromProject
    ? `/?work=${encodeURIComponent(fromProject)}#work`
    : '/#work'
  const [activeSection, setActiveSection] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(
    () =>
      typeof window !== 'undefined' &&
      (!onHome || window.scrollY >= window.innerHeight * 0.92),
  )
  const firstMenuLink = useRef<HTMLAnchorElement>(null)
  const routeActive = location.pathname.startsWith('/work/') ? 'work' : ''
  const active = onHome ? activeSection : routeActive

  useEffect(() => {
    if (location.pathname !== '/') return
    const triggers = navItems.map((item) =>
      ScrollTrigger.create({
        trigger: `#${item.key}`,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => {
          if (self.isActive) setActiveSection(item.key)
        },
      }),
    )
    return () => {
      triggers.forEach((trigger) => trigger.kill())
    }
  }, [location.pathname])

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        setScrolled(!onHome || y >= window.innerHeight * 0.92)
      },
      onRefresh: (self) => setScrolled(!onHome || self.scroll() >= window.innerHeight * 0.92),
    })
    return () => trigger.kill()
  }, [onHome, location.pathname])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.activeElement as HTMLElement | null
    stopScroll()
    firstMenuLink.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onPopState = () => setMenuOpen(false)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('popstate', onPopState)
      resumeScroll()
      previous?.focus?.()
    }
  }, [menuOpen])

  const goToSection = (event: React.MouseEvent<HTMLAnchorElement>, key: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setMenuOpen(false)
    if (onHome) {
      if (key === 'top') {
        setActiveSection('')
        scrollToTop()
      } else {
        scrollToSelector(`#${key}`)
      }
    } else {
      setActiveSection(key === 'top' ? '' : key)
      frameNavigate(navigate, key === 'top' ? '/' : `/#${key}`)
    }
  }

  const goToWorkIndex = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setMenuOpen(false)
    frameNavigate(navigate, workBackTo)
  }

  return (
    <header
      ref={headerRef}
      className={[
        'site-head',
        onHome && !scrolled && !menuOpen ? 'is-home-top' : '',
        scrolled ? 'is-scrolled' : '',
        menuOpen ? 'is-menu-open' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="site-head__inner">
        {isCase ? (
          <Link
            className="site-back"
            to={workBackTo}
            onClick={goToWorkIndex}
          >
            <i aria-hidden="true">←</i>
            <span>返回作品</span>
          </Link>
        ) : (
          <Link
            className="brand"
            to="/"
            onClick={(event) => goToSection(event, 'top')}
          >
            <FrameLogo className="brand__mark" />
            <span className="brand__name">孙健翔</span>
            <span className="brand__sub">SUN JIANXIANG</span>
            <span className="sr-only">回到首页</span>
          </Link>
        )}

        <nav className="site-nav" aria-label="主导航">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={onHome ? `#${item.key}` : `${withBase('/')}#${item.key}`}
              className={active === item.key ? 'is-active' : ''}
              aria-current={active === item.key ? (onHome ? 'location' : 'page') : undefined}
              onClick={(event) => goToSection(event, item.key)}
            >
              <span>{item.label}</span>
              <i aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="site-head__actions">
          <a className="head-cta" href={`mailto:${site.email}`}>
            <span>联系我</span>
            <i aria-hidden="true">↗</i>
          </a>
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? '关闭' : '菜单'}</span>
            <i aria-hidden="true" />
            <i aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="mobile-menu__nav" aria-label="移动端导航">
            {navItems.map((item, index) => (
              <a
                key={item.key}
                href={onHome ? `#${item.key}` : `${withBase('/')}#${item.key}`}
                ref={index === 0 ? firstMenuLink : undefined}
                onClick={(event) => goToSection(event, item.key)}
              >
                <span className="mobile-menu__num">0{index + 1}</span>
                <span>{item.label}</span>
                <span className="mobile-menu__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <p>{site.school} · {site.location}</p>
          </div>
        </div>
      )}
    </header>
  )
}
