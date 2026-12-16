import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const EASE = 'power3.out'
export const EASE_IN_OUT = 'power3.inOut'

/** One shared driver: time, pointer and scroll progress, all advanced by GSAP's ticker. */
export const scroll = {
  target: 0,
  current: 0,
  velocity: 0,
  progress: 0,
  time: 0,
  pointerX: 0,
  pointerY: 0,
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null
let tick: ((time: number) => void) | null = null
let engineStarted = false

export function startEngine() {
  if (engineStarted || typeof window === 'undefined') return
  engineStarted = true
  if (prefersReducedMotion()) return

  lenis = new Lenis({
    autoRaf: false,
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.15,
  })

  lenis.on('scroll', (instance) => {
    scroll.target = instance.animatedScroll
    ScrollTrigger.update()
  })

  tick = (time: number) => {
    lenis?.raf(time * 1000)
    scroll.time = time
    scroll.current += (scroll.target - scroll.current) * 0.12
    scroll.progress = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  }
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  window.addEventListener('resize', onResize, { passive: true })
}

export function stopEngine() {
  if (tick) gsap.ticker.remove(tick)
  tick = null
  lenis?.destroy()
  lenis = null
  window.removeEventListener('resize', onResize)
  engineStarted = false
}

function onResize() {
  ScrollTrigger.refresh()
}

export function scrollToSelector(selector: string, immediate = false) {
  const target = document.querySelector<HTMLElement>(selector)
  if (!target) return
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.25, immediate })
  } else {
    target.scrollIntoView({ behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }
}

export function scrollToPosition(top: number, immediate = false) {
  if (lenis) {
    // Page height changes between routes while Lenis caches its scroll limit
    // and the loader keeps the instance stopped. Refresh both before moving.
    lenis.resize()
    lenis.scrollTo(top, { immediate, duration: 1.25, force: true })
  } else {
    window.scrollTo({ top, behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}

export function scrollToTop(instant = false) {
  if (lenis) lenis.scrollTo(0, { immediate: instant })
  else window.scrollTo({ top: 0, behavior: instant || prefersReducedMotion() ? 'auto' : 'smooth' })
}

export function refreshScroll() {
  ScrollTrigger.refresh()
}

export function stopScroll() {
  lenis?.stop()
}

export function resumeScroll() {
  lenis?.start()
}

/** Page-level scroll choreography. Everything is created in a GSAP context and reverted on unmount. */
export function setupReveals(scope: HTMLElement) {
  const reduced = prefersReducedMotion()
  const focusCleanups: Array<() => void> = []
  const ctx = gsap.context(() => {
    const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope)
    if (reduced) {
      reveals.forEach((el) => gsap.set(el, { clearProps: 'all' }))
      return
    }

    const grouped = new Set<HTMLElement>()

    gsap.utils.toArray<HTMLElement>('[data-reveal-group]', scope).forEach((group) => {
      const cards = gsap.utils.toArray<HTMLElement>(':scope > [data-reveal="card"]', group)
      const media = gsap.utils.toArray<HTMLElement>(':scope > [data-reveal="media"]', group)
      if (!cards.length && !media.length) return

      cards.forEach((el) => grouped.add(el))
      media.forEach((el) => grouped.add(el))

      if (cards.length) {
        gsap.set(cards, { y: 64, opacity: 0 })
        const play = () =>
          gsap.to(cards, {
            y: 0,
            opacity: 1,
            duration: 1.15,
            ease: 'expo.out',
            stagger: 0.09,
            clearProps: 'transform,opacity',
          })
        if (group.getBoundingClientRect().top < window.innerHeight * 0.84) {
          play()
        } else {
          ScrollTrigger.create({
            trigger: group,
            start: 'top 84%',
            once: true,
            onEnter: play,
          })
        }
      }

      if (media.length) {
        gsap.set(media, { y: 46, clipPath: 'inset(0% 0% 100% 0%)' })
        const play = () =>
          gsap.to(media, {
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.3,
            ease: 'expo.out',
            stagger: 0.1,
            clearProps: 'clipPath,transform',
          })
        if (group.getBoundingClientRect().top < window.innerHeight * 0.84) {
          play()
        } else {
          ScrollTrigger.create({
            trigger: group,
            start: 'top 84%',
            once: true,
            onEnter: play,
          })
        }
      }

      // Keyboard and assistive focus must never land on an element that is
      // still waiting for its scroll reveal. Resolve the group immediately.
      const revealOnFocus = () => {
        if (cards.length) {
          gsap.killTweensOf(cards)
          gsap.set(cards, { y: 0, opacity: 1, clearProps: 'transform,opacity' })
        }
        if (media.length) {
          gsap.killTweensOf(media)
          gsap.set(media, { y: 0, clearProps: 'clipPath,transform' })
        }
      }
      group.addEventListener('focusin', revealOnFocus)
      focusCleanups.push(() => group.removeEventListener('focusin', revealOnFocus))
    })

    reveals.forEach((el) => {
      if (grouped.has(el)) return

      const mode = el.dataset.reveal ?? 'up'
      const delay = Number(el.dataset.revealDelay ?? 0)
      const trigger = {
        trigger: el,
        start: mode === 'display' ? 'top 90%' : 'top 88%',
        once: true,
      }

      if (mode === 'display') {
        gsap.fromTo(
          el,
          {
            yPercent: 34,
            skewY: 2,
            clipPath: 'inset(-18% -6% 100% -6%)',
          },
          {
            yPercent: 0,
            skewY: 0,
            clipPath: 'inset(-18% -6% -24% -6%)',
            duration: 1.4,
            delay,
            ease: 'expo.out',
            scrollTrigger: trigger,
            onComplete: () => gsap.set(el, { clearProps: 'clipPath,transform' }),
          },
        )
        return
      }

      if (mode === 'media') {
        gsap.fromTo(
          el,
          { y: 46, clipPath: 'inset(0% 0% 100% 0%)' },
          {
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.3,
            delay,
            ease: 'expo.out',
            scrollTrigger: trigger,
            onComplete: () => gsap.set(el, { clearProps: 'clipPath,transform' }),
          },
        )
        return
      }

      if (mode === 'card') {
        gsap.fromTo(
          el,
          { y: 58, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            delay,
            ease: 'expo.out',
            scrollTrigger: trigger,
          },
        )
        return
      }

      let from: gsap.TweenVars = { y: 42, opacity: 1 }
      let to: gsap.TweenVars = { y: 0, opacity: 1 }

      if (mode === 'clip') {
        from = { clipPath: 'inset(100% 0% 0% 0%)', y: 0, opacity: 1 }
        to = { clipPath: 'inset(0% 0% 0% 0%)' }
      } else if (mode === 'fade') {
        from = { opacity: 0, y: 0 }
        to = { opacity: 1, y: 0 }
      } else if (mode === 'scan') {
        from = { clipPath: 'inset(0% 0% 100% 0%)', y: 0, opacity: 1 }
        to = { clipPath: 'inset(0% 0% 0% 0%)' }
      }

      gsap.fromTo(el, from, {
        ...to,
        duration: mode === 'clip' || mode === 'scan' ? 1.25 : 1.05,
        delay,
        ease: 'expo.out',
        scrollTrigger: trigger,
      })
    })

    gsap.utils.toArray<HTMLElement>('[data-parallax]', scope).forEach((el) => {
      const frame = el.closest('figure, .case__frame, .about-new__photo, .project__frame') ?? el
      gsap.fromTo(
        el,
        { yPercent: -3.2, scale: 1.07 },
        {
          yPercent: 3.2,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        },
      )
    })
  }, scope)

  // Above-the-fold content on inner pages should be visible immediately.
  ScrollTrigger.refresh()
  return () => {
    focusCleanups.forEach((cleanup) => cleanup())
    ctx.revert()
  }
}

/** A brief, real selection flash used when a project frame is hovered or pressed. */
export function pulseSelection(el: HTMLElement) {
  gsap.fromTo(
    el,
    { opacity: 0, scale: 1.06 },
    { opacity: 1, scale: 1, duration: 0.6, ease: EASE, overwrite: true },
  )
}

export { gsap, ScrollTrigger }
