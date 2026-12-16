import { useEffect, useLayoutEffect, useRef } from 'react'
import { site } from '../data/site'
import { gsap, prefersReducedMotion, scrollToSelector } from '../lib/engine'
import { withBase } from '../lib/assets'

type HeroProps = {
  loaded: boolean
}

export function Hero({ loaded }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const playRef = useRef<() => void>(() => {})
  const reduced = prefersReducedMotion()
  const compact =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
  const nameChars = Array.from(site.name)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || reduced) return

    const ctx = gsap.context(() => {
      gsap.set('.hero__film', {
        scale: 1.16,
        clipPath: 'inset(7% 7% 7% 7% round 10px)',
      })
      gsap.set('.hero__display', {
        yPercent: 112,
        opacity: 0,
        rotate: 1.5,
        clipPath: 'inset(-18% -6% 100% -6%)',
      })
      gsap.set('.hero__char-inner', {
        yPercent: 118,
        rotate: 5,
        scaleY: 0.76,
        transformOrigin: '50% 100%',
      })
      gsap.set('.hero__collection', { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set('[data-hero]', { y: 22, opacity: 0 })

      let played = false
      playRef.current = () => {
        if (played) return
        played = true
        videoRef.current?.play().catch(() => {})
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .to(
            '.hero__film',
            { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.9, ease: 'expo.inOut' },
            0,
          )
          .to('.hero__film', { scale: 1, duration: 3.1, ease: 'power2.out' }, 0)
          .to(
            '.hero__display',
            {
              yPercent: 0,
              opacity: 1,
              rotate: 0,
              clipPath: 'inset(-18% -6% -24% -6%)',
              duration: 1.55,
            },
            0.06,
          )
          .to(
            '.hero__char-inner',
            { yPercent: 0, rotate: 0, scaleY: 1, duration: 1.25, stagger: 0.11 },
            0.2,
          )
          .to('.hero__collection', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15 }, 0.62)
          .to(
            '[data-hero]',
            { y: 0, opacity: 1, duration: 1.05, stagger: 0.08, ease: 'power3.out' },
            0.42,
          )
      }
    }, section)

    return () => {
      ctx.revert()
      playRef.current = () => {}
    }
  }, [reduced])

  useEffect(() => {
    if (loaded) playRef.current()
  }, [loaded])

  const onScrollClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    scrollToSelector('#about')
  }

  return (
    <section className="hero" id="top" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        {reduced || compact ? (
          <div className="hero__film hero__film--poster" />
        ) : (
          <video
            className="hero__film"
            ref={videoRef}
            src={withBase('/media/hero-reel.mp4')}
            poster={withBase('/media/hero-poster.webp')}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
          />
        )}
        <div className="hero__veil" />
      </div>

      <div className="hero__content">
        <p className="hero__display" aria-hidden="true">
          Portfolio
        </p>

        <p className="hero__eyebrow" data-hero>
          PORTFOLIO / GUANGZHOU
        </p>

        <div className="hero__title-group">
          <h1 id="hero-title" className="hero__name" aria-label={site.name}>
            <span className="hero__name-inner" aria-hidden="true">
              {nameChars.map((char, index) => (
                <span className="hero__char" key={`${char}-${index}`}>
                  <span className="hero__char-inner">{char}</span>
                </span>
              ))}
            </span>
          </h1>
          <p className="hero__collection" aria-hidden="true">
            作品集
            <span>FOLIO</span>
          </p>
        </div>

        <p className="hero__meta" data-hero>
          <span>{site.school}</span>
          <span>{site.major}</span>
          <span>{site.grade}</span>
        </p>

        <div className="hero__bottom">
          <a className="hero__cta" href={`mailto:${site.email}`} data-hero>
            <span>一起聊一个项目</span>
            <i aria-hidden="true">↗</i>
          </a>
          <a className="hero__scroll" href="#about" onClick={onScrollClick}>
            <span>向下</span>
            <i aria-hidden="true" />
          </a>
          <p className="hero__folio" data-hero>
            SUN JIANXIANG
            <span>FOLIO / 2026</span>
          </p>
        </div>
      </div>
    </section>
  )
}
