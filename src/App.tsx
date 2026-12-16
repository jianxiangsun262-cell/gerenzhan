import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { FrameCurtain } from './components/FrameCurtain'
import { Loader } from './components/Loader'
import { SiteHeader } from './components/SiteHeader'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { WorkCase } from './pages/WorkCase'
import {
  prefersReducedMotion,
  refreshScroll,
  resumeScroll,
  scrollToSelector,
  startEngine,
  stopEngine,
  stopScroll,
} from './lib/engine'

export default function App() {
  const location = useLocation()
  const reduced = prefersReducedMotion()
  const desktop = typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches
  const [showLoader, setShowLoader] = useState(!reduced && desktop)
  const [loaded, setLoaded] = useState(reduced || !desktop)

  useEffect(() => {
    startEngine()
    return () => stopEngine()
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const mobile = window.matchMedia('(max-width: 900px)')
    const syncBoot = () => {
      const onHome = location.pathname === '/'
      root.classList.toggle('boot-home', onHome)

      const boot = document.querySelector<HTMLElement>('.boot-hero')
      if (boot?.tagName === 'MAIN') {
        const section = document.createElement('section')
        section.className = boot.className
        section.setAttribute('aria-label', boot.getAttribute('aria-label') ?? '首屏')
        while (boot.firstChild) section.appendChild(boot.firstChild)
        boot.replaceWith(section)
      }

      const title = document.querySelector<HTMLElement>('.boot-hero .hero__name')
      if (!title) return
      const tag = mobile.matches && onHome ? 'h1' : 'div'
      if (title.tagName.toLowerCase() === tag) return
      const next = document.createElement(tag)
      next.className = title.className
      next.innerHTML = title.innerHTML
      if (tag === 'div') next.setAttribute('aria-hidden', 'true')
      title.replaceWith(next)
    }
    syncBoot()
    mobile.addEventListener('change', syncBoot)
    return () => mobile.removeEventListener('change', syncBoot)
  }, [location.pathname])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null
      const anchor = target?.closest?.('.boot-hero a[href^="#"]')
      const href = anchor?.getAttribute('href')
      if (!href) return
      event.preventDefault()
      scrollToSelector(href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (showLoader) {
      root.classList.add('is-loading')
      stopScroll()
      return () => {
        root.classList.remove('is-loading')
      }
    }
    root.classList.remove('is-loading')
    resumeScroll()
    const timer = window.setTimeout(refreshScroll, 60)
    return () => {
      window.clearTimeout(timer)
      root.classList.remove('is-loading')
    }
  }, [showLoader])

  const handleLoaderDone = useCallback(() => {
    setLoaded(true)
    setShowLoader(false)
  }, [])

  return (
    <>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home loaded={loaded} />} />
        <Route path="/work/:slug" element={<WorkCase />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <FrameCurtain />
      {showLoader && <Loader onDone={handleLoaderDone} />}
    </>
  )
}
