import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { nav, cycles } from '../data/school'
import { Arrow } from './Icons'
import { ease } from './Motion'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let last = window.scrollY, tick = false
    const on = () => {
      if (tick) return
      tick = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        setHidden(y > 480 && y > last + 4 ? true : y < last - 4 ? false : hidden)
        last = y; tick = false
      })
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
    // eslint-disable-next-line
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const darkHero = !scrolled && !open && /^\/($|etablissement|cycles|vie-scolaire|activites|actualites|contact|pre-inscription)/.test(pathname)
  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  return (
    <>
      <header className={`header ${scrolled || open ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'menu-open' : ''} ${darkHero ? 'on-dark' : ''} ${darkHero || open ? 'lt' : ''}`}>
        <div className="header__in">
          <Link to="/" className="brand" aria-label="Groupe Scolaire Galilée – Vivaldi – Jean Mermoz, accueil">
            <img className="brand__dark" src="/images/logo-color.png" alt="" width="66" height="66" />
            <img className="brand__light" src="/images/logo-light.png" alt="" width="66" height="66" />
            
          </Link>
          <nav className="nav" aria-label="Navigation principale">
            {nav.map((n) => (
              <div className="nav__item" key={n.to}>
                <NavLink to={n.to} end={n.to === '/'} className="nav__link">
                  {n.label}
                  {isActive(n.to) && <motion.span layoutId="navbar" className="nav__bar" transition={{ duration: 0.5, ease }} />}
                </NavLink>
                {n.children && (
                  <div className="dd">
                    <span className="dd__label">Nos cycles</span>
                    {cycles.map((c, i) => (
                      <Link key={c.slug} to={`/cycles/${c.slug}`} className="dd__row" style={{ '--i': i }}>
                        <span className="dd__n">0{i + 1}</span>
                        <span className="dd__t"><b>{c.name}</b><small>{c.ages}</small></span>
                        <Arrow />
                      </Link>
                    ))}
                    <Link to="/cycles" className="dd__all" style={{ '--i': cycles.length }}>Voir tous les cycles <Arrow /></Link>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="header__cta">
            <Link to="/pre-inscription" className="btn btn--gold btn--sm">Pré-inscription <Arrow /></Link>
            <button className="burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOpen(!open)}><span /><span /><span /></button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="mobile" role="dialog" aria-label="Menu" initial={{ clipPath: 'circle(0% at calc(100% - 48px) 44px)' }} animate={{ clipPath: 'circle(150% at calc(100% - 48px) 44px)' }} exit={{ clipPath: 'circle(0% at calc(100% - 48px) 44px)' }} transition={{ duration: 0.7, ease }}>
            {nav.map((n, i) => (
              <motion.div key={n.to} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease }}>
                <Link to={n.to} className="m-link" aria-current={isActive(n.to) && (n.to !== '/' || pathname === '/') ? 'page' : undefined}>{n.label}</Link>
                {n.children && <div className="m-sub">{cycles.map((c) => <Link key={c.slug} to={`/cycles/${c.slug}`}>{c.name}</Link>)}</div>}
              </motion.div>
            ))}
            <div className="m-foot">
              <Link to="/pre-inscription" className="btn btn--gold">Pré-inscription <Arrow /></Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
