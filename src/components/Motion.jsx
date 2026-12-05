import { useEffect, useRef } from 'react'
import { motion, useInView, animate, useReducedMotion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

/** Fade + rise on scroll (once). */
export function Reveal({ children, delay = 0, y = 26, as = 'div', className, ...rest }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.9, delay, ease }} {...rest}>
      {children}
    </M>
  )
}

/** Staggered children wrapper. */
export function Stagger({ children, className, gap = 0.09, as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: 0.05 } } }}>
      {children}
    </M>
  )
}
export const item = { hidden: { opacity: 0, y: 44, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.95, ease } } }
export function Item({ children, className, as = 'div', ...rest }) {
  const M = motion[as]
  return <M className={className} variants={item} {...rest}>{children}</M>
}

/** Headline revealed word by word, masked. `children` is a string; `gold` words rendered italic gold. */
export function SplitText({ text, as = 'h1', className, delay = 0, gold = [], inView = false }) {
  const M = motion[as]
  const words = text.split(' ')
  const anim = inView ? { whileInView: 'show', viewport: { once: true } } : { animate: 'show' }
  return (
    <M className={className} initial="hidden" {...anim} aria-label={text} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}>
      {words.map((w, i) => (
        <span className="split" key={i} aria-hidden="true">
          <motion.span variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 1, ease } } }} className={gold.map((g) => g.replace(/[.,]/g, '')).includes(w.replace(/[.,]/g, '')) ? 'gold' : undefined}>
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </M>
  )
}

/** Count up when scrolled into view. */
export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const fmt = (n) => Math.round(n).toLocaleString('fr-FR')
  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduce) { ref.current.textContent = fmt(to) + suffix; return }
    const c = animate(0, to, { duration: 2.2, ease, onUpdate: (v) => { if (ref.current) ref.current.textContent = fmt(v) + suffix } })
    return () => c.stop()
  }, [inView, to, suffix, reduce])
  return <b ref={ref}>{fmt(0)}{suffix}</b>
}

/** Image with clip-path reveal on scroll and lazy loading. */
export function Photo({ photo, className = '', sizes, eager = false, style, zoom = true, imgStyle, useSm = false }) {
  return (
    <motion.div className={`frame ${zoom ? 'frame--zoom' : ''} ${className}`} style={style} initial={{ clipPath: 'inset(8% 8% 8% 8% round 18px)', opacity: 0.4 }} whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 18px)', opacity: 1 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 1.2, ease }}>
      <img src={useSm ? photo.sm : photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading={eager ? 'eager' : 'lazy'} decoding="async" sizes={sizes} style={imgStyle} />
    </motion.div>
  )
}
