import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ease } from './Motion'

export default function Loader() {
  const reduce = useReducedMotion()
  const seen = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('gvjm-loaded')
  const [show, setShow] = useState(!seen && !reduce)
  useEffect(() => {
    if (!show) return
    document.documentElement.style.overflow = 'hidden'
    const t = setTimeout(() => setShow(false), 1500)
    return () => { clearTimeout(t); document.documentElement.style.overflow = '' }
  }, [show])
  useEffect(() => { if (!show) { sessionStorage.setItem('gvjm-loaded', '1'); document.documentElement.style.overflow = '' } }, [show])
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" role="status" aria-label="Chargement" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease }}>
          <div className="loader__in">
            <motion.img src="/images/logo-light.png" alt="Logo Groupe Scolaire Vivaldi" width="240" height="154" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease }} />
            <div className="loader__bar"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.25, ease: 'easeInOut' }} /></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
