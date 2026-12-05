import { useEffect } from 'react'

/** Pointer-following 3D tilt + light for every card (event delegation, no per-card code). */
const SEL = '.kcard, .pcard, .tile, .counter, .ncard, .cside, .nfeed__card, .logoc'
export default function CardFx() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return
    let el = null, raf = 0
    const reset = (c) => { if (!c) return; c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); c.classList.remove('fx-on') }
    const move = (e) => {
      const c = e.target.closest?.(SEL)
      if (c !== el) { reset(el); el = c; if (c) c.classList.add('fx-on') }
      if (!c) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = c.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
        c.style.setProperty('--ry', `${(px - 0.5) * 9}deg`)
        c.style.setProperty('--rx', `${(0.5 - py) * 9}deg`)
        c.style.setProperty('--mx', `${px * 100}%`)
        c.style.setProperty('--my', `${py * 100}%`)
      })
    }
    const leave = () => { reset(el); el = null }
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('blur', leave)
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); window.removeEventListener('blur', leave) }
  }, [])
  return null
}
