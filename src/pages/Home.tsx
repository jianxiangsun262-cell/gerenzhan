import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AboutSection } from '../components/AboutSection'
import { ContactSection } from '../components/ContactSection'
import Grainient from '../components/Grainient'
import { Hero } from '../components/Hero'
import { Seo } from '../components/Seo'
import { StrengthsSection } from '../components/StrengthsSection'
import { WorkSection } from '../components/WorkSection'
import { projects, site } from '../data/site'
import {
  prefersReducedMotion,
  refreshScroll,
  scrollToPosition,
  scrollToSelector,
  scrollToTop,
  setupReveals,
} from '../lib/engine'

type HomeProps = {
  loaded: boolean
}

function useMobileHero() {
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)')
    const onChange = () => setMobile(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return mobile
}

export function Home({ loaded }: HomeProps) {
  const mainRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const mobileHero = useMobileHero()
  const reduced = prefersReducedMotion()
  const motionEnabled = !mobileHero && !reduced
  const workParam = new URLSearchParams(location.search).get('work')
  const workSlug = projects.some((project) => project.slug === workParam) ? workParam : null

  useLayoutEffect(() => {
    const scope = mainRef.current
    if (!scope) return
    return setupReveals(scope)
  }, [])

  useLayoutEffect(() => {
    // Returning from a case study restores a specific showcase card instead.
    // WorkShowcase owns the desktop restore; the compact list restores below.
    if (workSlug) return
    scrollToTop(true)
    refreshScroll()
    if (!location.hash) return
    const timer = window.setTimeout(() => {
      scrollToSelector(location.hash, true)
      refreshScroll()
    }, 80)
    return () => window.clearTimeout(timer)
  }, [location.key, location.hash, location.search, workSlug])

  useLayoutEffect(() => {
    if (!workSlug || motionEnabled) return
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`project-${workSlug}`)
      if (!target) return
      scrollToPosition(window.scrollY + target.getBoundingClientRect().top - 104, true)
      refreshScroll()
    }, 140)
    return () => window.clearTimeout(timer)
  }, [location.key, motionEnabled, workSlug])

  return (
    <>
      <Seo
        title="孙健翔 · 作品集 | 广州美术学院"
        description={site.description}
      />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {!mobileHero && <Hero loaded={loaded} />}
        <div className="afterhero">
          <div className="afterhero__field" aria-hidden="true">
            {motionEnabled && (
              <Grainient
                colors={['#0c101b', '#18233d', '#2d416b', '#7284b8', '#131611']}
                type="linear"
                angle={132}
                bands={1}
                speed={0.38}
                flow={0.86}
                scale={1.12}
                softness={1}
                silk={0.38}
                grainAmount={0.055}
                grainSize={1.15}
                grainAnimated
                contrast={1.04}
                saturation={1.02}
                variation={0.8}
                interactive={false}
                stir={0}
                clickSwirl={false}
                intro
                dpr={1.5}
              />
            )}
          </div>
          <AboutSection />
          <WorkSection interactive={motionEnabled} />
          <StrengthsSection />
        </div>
        <ContactSection />
      </main>
    </>
  )
}
