import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/engine'
import { withBase } from '../lib/assets'

type LoaderProps = {
  onDone: () => void
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export function Loader({ onDone }: LoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (prefersReducedMotion()) {
      onDoneRef.current()
      return
    }

    let cancelled = false
    const countEl = root.querySelector<HTMLElement>('.loader__count-num')
    const counter = { value: 0 }
    const counterTween = gsap.to(counter, {
      value: 100,
      duration: 0.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (countEl) countEl.textContent = String(Math.round(counter.value)).padStart(2, '0')
      },
    })

    const fonts = document.fonts?.ready ?? Promise.resolve()
    const poster = new Promise<void>((resolve) => {
      const img = new Image()
      img.onload = () => resolve()
      img.onerror = () => resolve()
      img.src = withBase('/media/hero-poster.webp')
    })
    const minimum = wait(500)
    const ready = Promise.race([Promise.all([fonts, poster]), wait(500)])

    let exitTl: gsap.core.Timeline | null = null

    Promise.all([minimum, ready]).then(() => {
      if (cancelled) return
      exitTl = gsap.timeline({
        onComplete: () => {
          if (!cancelled) onDoneRef.current()
        },
      })
      exitTl
        .to(
          root.querySelectorAll('.loader__top, .loader__bottom'),
          { opacity: 0, y: -10, duration: 0.16, ease: 'power2.out' },
          0,
        )
        .to(root.querySelector('.loader__grid'), { scale: 3.08, duration: 0.36, ease: 'power3.inOut' }, 0.02)
        .to(root, { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0.34)
    })

    return () => {
      cancelled = true
      counterTween.kill()
      exitTl?.kill()
      gsap.killTweensOf(root)
      gsap.killTweensOf(root.querySelectorAll('.loader__grid, .loader__top, .loader__bottom'))
    }
  }, [])

  return (
    <div className="loader" id="loader" ref={rootRef} role="status" aria-label="正在装载作品集">
      <div className="loader__grid" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className={`loader__cell ${index === 4 ? 'is-selected' : ''}`}>
            {index === 4 ? (
              <span className="loader__selected-label">05 / SELECTED</span>
            ) : (
              <span>{String(index + 1).padStart(2, '0')}</span>
            )}
          </div>
        ))}
      </div>
      <div className="loader__ui">
        <div className="loader__top">
          <span>孙健翔 / SUN JIANXIANG</span>
          <span>AIGC 视觉设计 / AI 广告创意</span>
        </div>
        <div className="loader__bottom">
          <span>九帧，选一帧。</span>
          <span className="loader__count">
            <b className="loader__count-num">00</b>
            <i> / 100</i>
          </span>
          <span>广州 · 2026</span>
        </div>
      </div>
    </div>
  )
}
