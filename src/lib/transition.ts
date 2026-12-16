import gsap from 'gsap'
import type { NavigateFunction } from 'react-router-dom'
import { prefersReducedMotion } from './engine'

let busy = false

/**
 * Nine cells close from the centre, the selected centre frame fills, the route changes,
 * then the grid opens from the edges. The layout is intentionally not a generic fade.
 */
export function frameNavigate(navigate: NavigateFunction, to: string) {
  const curtain = document.getElementById('frame-curtain')
  if (prefersReducedMotion() || !curtain || busy) {
    navigate(to)
    return
  }

  busy = true
  const cells = gsap.utils.toArray<HTMLElement>('.curtain__cell', curtain)
  gsap.killTweensOf([curtain, ...cells])
  gsap.set(curtain, { visibility: 'visible', pointerEvents: 'auto' })
  gsap.set(cells, { scaleY: 0, transformOrigin: '50% 0%' })

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(curtain, { visibility: 'hidden', pointerEvents: 'none' })
      gsap.set(cells, { clearProps: 'transform' })
      busy = false
    },
  })

  tl.to(cells, {
    scaleY: 1,
    duration: 0.42,
    stagger: { each: 0.02, from: 'center' },
    ease: 'power3.inOut',
  })
    .add(() => {
      navigate(to)
    }, 0.6)
    .set(cells, { transformOrigin: '50% 100%' }, 0.68)
    .to(
      cells,
      {
        scaleY: 0,
        duration: 0.52,
        stagger: { each: 0.018, from: 'edges' },
        ease: 'power3.inOut',
      },
      0.7,
    )
}
