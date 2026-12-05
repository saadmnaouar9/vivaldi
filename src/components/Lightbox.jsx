import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Close, Left, Chevron } from './Icons'

export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null
  const go = useCallback((d) => onChange((index + d + items.length) % items.length), [index, items.length, onChange])
  useEffect(() => {
    if (!open) return
    const k = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', k)
    document.documentElement.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.documentElement.style.overflow = '' }
  }, [open, go, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="lb" role="dialog" aria-modal="true" aria-label="Galerie photo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose}>
          <button className="lb-x" onClick={onClose} aria-label="Fermer" autoFocus><Close /></button>
          <button className="lb-p" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Image précédente"><Left /></button>
          <button className="lb-n" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Image suivante"><Chevron /></button>
          <AnimatePresence mode="wait">
            <motion.figure key={index} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.985 }} transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()}>
              <img src={items[index].src} alt={items[index].alt} />
              <figcaption>{items[index].caption || items[index].alt}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
